import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function request(path) {
  return worker.fetch(new Request(`https://preview.example${path}`));
}

test("serves the homepage and shared assets", async () => {
  const home = await request("/");
  assert.equal(home.status, 200);
  assert.match(home.headers.get("content-type"), /^text\/html/);
  assert.match(await home.text(), /Sriharsha Kondapalli/);

  const css = await request("/styles.css?v=20260722-5");
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type"), /^text\/css/);
});

test("serves project routes and binary images", async () => {
  const project = await request("/projects/prosperity.html");
  assert.equal(project.status, 200);
  assert.match(await project.text(), /IMC Prosperity Trading Competition/);

  const image = await request("/images/og-social.png");
  assert.equal(image.status, 200);
  assert.equal(image.headers.get("content-type"), "image/png");
  assert.ok((await image.arrayBuffer()).byteLength > 1000);
});

test("every case study preserves navigation and document landmarks", async () => {
  const slugs = [
    "asset-pricing",
    "enterprise-ai",
    "lazy-prices",
    "litigation-signals",
    "neural-networks",
    "prosperity",
  ];

  for (const slug of slugs) {
    const response = await request(`/projects/${slug}.html`);
    const html = await response.text();
    assert.equal(response.status, 200, slug);
    assert.match(html, /<main id="main-content">/, slug);
    assert.match(
      html,
      /<script src="\.\.\/menu\.js\?v=20260722-6"><\/script>/,
      slug,
    );
    assert.match(html, /aria-controls="mobileOverlay"/, slug);
    assert.match(html, /href="\.\.\/index\.html#work"/, slug);
    assert.doesNotMatch(html, /harsha203|#hero|#projects/, slug);
  }
});

test("returns a real 404 for unknown routes", async () => {
  const response = await request("/missing");
  assert.equal(response.status, 404);
});
