import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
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
  const { App } = await import(pathToFileURL(resolve(temp, "app.mjs")).href);
  const html = await readFile("dist/index.html", "utf8");
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) throw new Error("Missing React root");
  const markup = renderToString(createElement(App));
  await writeFile("dist/index.html", html.replace(marker, () => '<div id="root">' + markup + '</div>'));
} finally {
  await rm(temp, { recursive: true, force: true });
}
