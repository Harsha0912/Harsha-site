import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { renderDesign, renderGallery, concepts } from "./design-html.mjs";

const root = new URL("../", import.meta.url);
const port = Number(process.env.DESIGN_PREVIEW_PORT || 4174);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const conceptByPath = new Map(
  concepts.map((concept) => [`/designs/${concept.slug}/`, concept]),
);

createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (
    pathname === "/designs" ||
    concepts.some((concept) => pathname === `/designs/${concept.slug}`)
  ) {
    response.writeHead(308, { location: `${pathname}/` });
    response.end();
    return;
  }

  if (pathname === "/designs/" || pathname === "/designs/index.html") {
    response.writeHead(200, { "content-type": mimeTypes[".html"] });
    response.end(renderGallery());
    return;
  }

  const concept = conceptByPath.get(pathname);
  if (concept) {
    response.writeHead(200, { "content-type": mimeTypes[".html"] });
    response.end(renderDesign(concept));
    return;
  }

  try {
    const file = new URL(pathname.replace(/^\//, ""), root);
    const body = await readFile(file);
    response.writeHead(200, {
      "content-type":
        mimeTypes[extname(pathname)] || "application/octet-stream",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => {
  process.stdout.write(`Design gallery: http://127.0.0.1:${port}/designs/\n`);
});
