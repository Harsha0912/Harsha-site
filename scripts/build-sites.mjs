import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { renderDesign, renderGallery, concepts } from "./design-html.mjs";

const root = new URL("../", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const output = new URL("../dist/server/", import.meta.url);
const sourceDirectories = ["images", "projects", "designs"];
const sourceFiles = [
  "favicon.svg",
  "index.html",
  "menu.js",
  "robots.txt",
  "script.js",
  "sitemap.xml",
  "styles.css",
];
const allowedExtensions = new Set([".css", ".html", ".js", ".png", ".svg"]);

async function collectFiles(directory) {
  const entries = await readdir(new URL(`${directory}/`, root), {
    withFileTypes: true,
  });
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collectFiles(path);
    if (entry.isFile() && allowedExtensions.has(extname(entry.name))) {
      sourceFiles.push(path);
    }
  }
}

for (const directory of sourceDirectories) await collectFiles(directory);

sourceFiles.sort();
const assets = {};
for (const file of sourceFiles) {
  assets[`/${file}`] = (await readFile(new URL(file, root))).toString("base64");
}
assets["/designs/index.html"] = Buffer.from(renderGallery()).toString("base64");
for (const concept of concepts) {
  assets[`/designs/${concept.slug}/index.html`] = Buffer.from(
    renderDesign(concept),
  ).toString("base64");
}

const worker = `const assets = ${JSON.stringify(assets)};
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function decode(base64) {
  const binary = atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    if (pathname.endsWith("/")) pathname += "index.html";
    else if (!assets[pathname] && assets[pathname + "/index.html"]) {
      url.pathname += "/";
      return Response.redirect(url, 308);
    }
    const encoded = assets[pathname];
    if (!encoded) return new Response("Not found", { status: 404 });

    const extension = pathname.slice(pathname.lastIndexOf("."));
    const isHtml = extension === ".html";
    return new Response(decode(encoded), {
      headers: {
        "cache-control": isHtml ? "no-cache" : "public, max-age=3600",
        "content-type": mimeTypes[extension] || "application/octet-stream",
        "x-content-type-options": "nosniff",
      },
    });
  },
};
`;

await rm(dist, { force: true, recursive: true });
await mkdir(output, { recursive: true });
await writeFile(new URL("index.js", output), worker);
