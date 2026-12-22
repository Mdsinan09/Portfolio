import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Compile the same component tree for Node, outside the published directory.
const temp = await mkdtemp(resolve(".prerender-"));
try {
  await build({
    publicDir: false,
    build: {
      ssr: "src/App.tsx",
      outDir: temp,
      rollupOptions: { output: { entryFileNames: "app.mjs" } },
    },
  });
  const { App, pages } = await import(
    pathToFileURL(resolve(temp, "app.mjs")).href
  );
  // Preserve old image links while giving new shares a content-specific URL.
  const image = await readFile("dist/og-image.jpg");
  const version = createHash("sha256").update(image).digest("hex").slice(0, 12);
  const filename = `portfolio-${version}.jpg`;
  await writeFile("dist/" + filename, image);
  const html = (await readFile("dist/index.html", "utf8")).replaceAll("/og-image.jpg", "/" + filename);
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) throw new Error("Missing React root");
  const origin = "https://mdsinan09.dpdns.org";
  const person = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1],
  );
  delete person["@context"];
  for (const [page, meta] of Object.entries(pages)) {
    const markup = renderToString(createElement(App, { page }));
    const url = origin + meta.path;
    const schema = {
      "@context": "https://schema.org",
      "@type": page === "home" ? "ProfilePage" : "CollectionPage",
      url,
      name: meta.title,
      description: meta.description,
      [page === "home" ? "mainEntity" : "author"]: person,
    };
    const head = html
      .replaceAll(pages.home.title, meta.title)
      .replaceAll(pages.home.description, meta.description)
      .replaceAll(origin + '/"', url + '"')
      .replace(/<script type="application\/ld\+json">[\s\S]+?<\/script>/, () =>
        page === "missing"
          ? ""
          : '<script type="application/ld+json">' +
            JSON.stringify(schema) +
            "</script>",
      );
    const output = head.replace(
      marker,
      () => '<div id="root">' + markup + "</div>",
    );
    if (page === "missing") {
      await writeFile(
        "dist/404.html",
        output.replace("index, follow", "noindex, follow"),
      );
    } else {
      const folder = "dist" + meta.path;
      await mkdir(folder, { recursive: true });
      await writeFile(resolve(folder, "index.html"), output);
    }
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
