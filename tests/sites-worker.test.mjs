import assert from "node:assert/strict";
import test from "node:test";
import { concepts } from "../designs/catalog.mjs";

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

test("serves the gallery and ten complete design directions", async () => {
  assert.equal(concepts.length, 10);
  assert.equal(new Set(concepts.map((concept) => concept.slug)).size, 10);

  const gallery = await request("/designs/");
  const galleryHtml = await gallery.text();
  assert.equal(gallery.status, 200);
  assert.match(galleryHtml, /Same researcher/);
  assert.match(galleryHtml, /images\/design-gallery-og\.png/);

  const socialCard = await request("/images/design-gallery-og.png");
  assert.equal(socialCard.status, 200);
  assert.match(socialCard.headers.get("content-type"), /^image\/png/);

  const galleryRedirect = await request("/designs");
  assert.equal(galleryRedirect.status, 308);
  assert.equal(
    new URL(galleryRedirect.headers.get("location")).pathname,
    "/designs/",
  );

  for (const concept of concepts) {
    const response = await request(`/designs/${concept.slug}/`);
    const html = await response.text();
    assert.equal(response.status, 200, concept.slug);
    assert.match(html, /<main id="main">/, concept.slug);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, concept.slug);
    assert.match(html, /Sriharsha|SRIHARSHA/, concept.slug);
    assert.match(html, /harshakondapalli@utexas\.edu/, concept.slug);
    assert.match(html, /projects\/prosperity\.html/, concept.slug);
    assert.match(html, /projects\/enterprise-ai\.html/, concept.slug);
    assert.doesNotMatch(html, /harsha203|#hero|#projects/, concept.slug);

    const theme = await request(`/designs/themes/${concept.slug}.css`);
    assert.equal(theme.status, 200, concept.slug);
    assert.match(theme.headers.get("content-type"), /^text\/css/, concept.slug);

    const redirect = await request(`/designs/${concept.slug}`);
    assert.equal(redirect.status, 308, concept.slug);
    assert.equal(
      new URL(redirect.headers.get("location")).pathname,
      `/designs/${concept.slug}/`,
      concept.slug,
    );
  }
});

test("returns a real 404 for unknown routes", async () => {
  const response = await request("/missing");
  assert.equal(response.status, 404);

  const concept = await request("/designs/not-a-concept/");
  assert.equal(concept.status, 404);
});
