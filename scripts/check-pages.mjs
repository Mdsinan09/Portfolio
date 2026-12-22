import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const site = "https://mdsinan09.dpdns.org";
const files = {
  "/": "index.html",
  "/projects": "projects/index.html",
  "/credentials": "credentials/index.html",
  "/404": "404.html",
};
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
for (const [path, file] of Object.entries(files)) {
  const html = readFileSync("dist/" + file, "utf8");
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  if (path != "/404") {
    assert.ok(
      html.includes('rel="canonical" href="' + site + path + '"'),
      path,
    );
    assert.ok(sitemap.includes("<loc>" + site + path + "</loc>"), path);
  } else assert.ok(html.includes("noindex"));
  for (const [, target] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const [url, anchor] = target.split("#");
    const dest = files[url || path] || url.slice(1);
    assert.ok(existsSync("dist/" + dest), target);
    if (anchor)
      assert.ok(
        readFileSync("dist/" + dest, "utf8").includes('id="' + anchor + '"'),
        target,
      );
  }
  console.log("Checked", path);
}
