import { portfolio } from "../content/portfolio-data.mjs";
import { concepts } from "../designs/catalog.mjs";

const e = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const projectLink = (project, className = "project-link") => `
  <a class="${className}" href="${project.href}">
    <span class="project-no">${project.number}</span>
    <span class="project-title">${e(project.longTitle)}</span>
    <span class="project-discipline">${e(project.discipline)}</span>
    <strong class="project-outcome">${e(project.outcome)}</strong>
    <span class="project-arrow" aria-hidden="true">↗</span>
  </a>`;

const projectArticle = (project, className = "project-card") => `
  <article class="${className}" id="${project.id}">
    <header><span>${project.number} / ${e(project.year)}</span><span>${e(project.discipline)}</span></header>
    <h2>${e(project.longTitle)}</h2>
    <p>${e(project.summary)}</p>
    <strong>${e(project.outcome)}</strong>
    <ul aria-label="Tools">${project.tags.map((tag) => `<li>${e(tag)}</li>`).join("")}</ul>
    <a href="${project.href}">Open case study <span aria-hidden="true">↗</span></a>
  </article>`;

const proofMarkup = (className = "proof-grid") => `
  <section class="${className}" aria-label="Selected results">
    ${portfolio.proof
      .map(
        (item, index) =>
          `<div><span>0${index + 1}</span><strong>${e(item.value)}</strong><p>${e(item.label)}</p></div>`,
      )
      .join("")}
  </section>`;

const experienceMarkup = () => `
  <section class="experience" id="experience" aria-labelledby="experience-title">
    <header class="section-heading"><span>Experience</span><h2 id="experience-title">Signals become useful when they survive contact with reality.</h2></header>
    <div class="experience-list">${portfolio.experience
      .map(
        (item) =>
          `<article><time>${e(item.time)}</time><h3>${e(item.role)}</h3><strong>${e(item.organization)}</strong><p>${e(item.detail)}</p></article>`,
      )
      .join("")}</div>
  </section>`;

const footerMarkup = () => `
  <footer class="concept-footer" id="contact">
    <p>Have a difficult problem worth modeling?</p>
    <a href="mailto:${portfolio.person.email}">${portfolio.person.email}</a>
    <nav aria-label="Social links"><a href="${portfolio.person.github}">GitHub ↗</a><a href="${portfolio.person.linkedin}">LinkedIn ↗</a></nav>
    <small>© 2026 Sriharsha Kondapalli · Austin, Texas</small>
  </footer>`;

const hero = (concept, eyebrow, thesis = portfolio.person.statement) => `
  <section class="concept-hero" aria-labelledby="concept-title">
    <p class="hero-eyebrow">${e(eyebrow)}</p>
    <h1 id="concept-title"><span>${portfolio.person.firstName}</span> <span>${portfolio.person.lastName}</span></h1>
    <p class="hero-thesis">${e(thesis)}</p>
    <div class="hero-meta"><span>${portfolio.person.location}</span><span>${portfolio.person.education}</span><span>Class of ${portfolio.person.graduation}</span></div>
  </section>`;

function renderConstellation(concept) {
  return `${hero(concept, "Projection 0912 / Applied intelligence")}
    <section class="projection-controls progressive-only" aria-label="Change project projection"><button type="button" data-mode="impact" aria-pressed="true">Impact</button><button type="button" data-mode="domain" aria-pressed="false">Domain</button><button type="button" data-mode="time" aria-pressed="false">Time</button></section>
    <section class="constellation" aria-labelledby="map-title"><h2 id="map-title">Research coordinates</h2><div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div>${portfolio.projects.map((p) => projectArticle(p, `project-node node-${p.number}`)).join("")}</section>
    ${proofMarkup()}${experienceMarkup()}`;
}

function renderMonograph(concept) {
  return `<article class="monograph-cover">${hero(concept, "Issue 01 · Quantitative systems", "A monograph on signal, uncertainty, and models that have to work.")}${proofMarkup("cover-facts")}</article>
    <section class="monograph-abstract"><span>Abstract</span><p>${e(portfolio.person.about)}</p><aside>Keywords — ${portfolio.skills.join(" · ")}</aside></section>
    <section class="journal" aria-labelledby="journal-title"><header><span>Selected studies / Vol. I</span><h2 id="journal-title">Methods, findings, consequences.</h2></header>${portfolio.projects.map((p) => projectArticle(p, "journal-entry")).join("")}</section>
    ${experienceMarkup()}`;
}

function renderLedger(concept) {
  return `${hero(concept, "Research ledger / File 0912", "Models. Methods. Outcomes. No ornamental claims.")}
    ${proofMarkup("ledger-proof")}
    <section class="ledger" aria-labelledby="ledger-title"><header><h2 id="ledger-title">Experiment register</h2><span>Six verified studies</span></header><div class="ledger-table">${portfolio.projects.map((p) => projectLink(p, "ledger-row")).join("")}</div></section>
    <section class="method-strip" aria-label="Working methods">${portfolio.skills.map((skill, i) => `<span>${String(i + 1).padStart(2, "0")} ${skill}</span>`).join("")}</section>${experienceMarkup()}`;
}

function renderHypothesis() {
  return `<section class="hypothesis-hero" aria-labelledby="concept-title"><p>${portfolio.person.name} · Austin / 2026</p><h1 id="concept-title"><span>I BUILD</span><span>MODELS THAT</span><span>SURVIVE THE</span><span>REAL WORLD.</span></h1><a href="#evidence">Read the evidence ↓</a></section>
    ${proofMarkup("hypothesis-proof")}
    <section class="evidence" id="evidence" aria-labelledby="evidence-title"><header><span>Claim / evidence</span><h2 id="evidence-title">Six working hypotheses.</h2></header>${portfolio.projects.map((p) => `<article><p class="claim">${e(p.outcome)}</p><div><span>${p.number} · ${e(p.discipline)}</span><h3>${e(p.longTitle)}</h3><p>${e(p.summary)}</p><a href="${p.href}">Evidence ↗</a></div></article>`).join("")}</section>${experienceMarkup()}`;
}

function renderNotes(concept) {
  return `<div class="notebook-cover">${hero(concept, "Field Notes / Book 0912", "Observations on markets, models, evidence, and the decisions they support.")}<button class="progressive-only" type="button" data-toggle-clean aria-pressed="false">Toggle clean reading</button></div>
    <nav class="contents" aria-label="Study contents"><strong>Contents</strong>${portfolio.projects.map((p) => `<a href="#${p.id}"><span>${p.number}</span>${e(p.longTitle)}</a>`).join("")}</nav>
    <section class="studies" aria-label="Research studies">${portfolio.projects.map((p) => `<article id="${p.id}" class="study"><aside>Folio ${p.number}<br>${e(p.year)}<br>${e(p.discipline)}</aside><div><p class="annotation">Observed result → ${e(p.outcome)}</p><h2>${e(p.longTitle)}</h2><h3>Abstract</h3><p>${e(p.summary)}</p><h3>Methods</h3><p>${p.tags.map(e).join(" · ")}</p><a href="${p.href}">Read the full study ↗</a></div></article>`).join("")}</section>${experienceMarkup()}`;
}

function renderObservatory() {
  return `<section class="observatory-hero" aria-labelledby="concept-title"><div class="status"><span>SYS / ONLINE</span><span>AUS 30.2672° N</span><span>PORTFOLIO v10</span></div><h1 id="concept-title">SRIHARSHA<br>KONDAPALLI</h1><p>${e(portfolio.person.statement)}</p><div class="command"><label for="command-input">Command</label><input id="command-input" data-command-input placeholder="Type help, work, about, contact" autocomplete="off"><output data-command-output>READY — press / to focus</output></div></section>
    ${proofMarkup("telemetry-proof")}
    <section class="telemetry" id="work" aria-labelledby="telemetry-title"><header><span>PROJECT TELEMETRY</span><h2 id="telemetry-title">Six active records</h2></header>${portfolio.projects.map((p) => `<article><div class="telemetry-head"><span>${p.number}</span><span>STATUS / VERIFIED</span></div><h3>${e(p.title)}</h3><strong>${e(p.outcome)}</strong><p>${e(p.summary)}</p><dl><dt>Domain</dt><dd>${e(p.discipline)}</dd><dt>Methods</dt><dd>${p.tags.map(e).join(" / ")}</dd></dl><a href="${p.href}">OPEN RECORD ↗</a></article>`).join("")}</section>${experienceMarkup()}`;
}

function renderPlayground() {
  return `<section class="playground-hero" aria-labelledby="concept-title"><p>Harsha's model playground</p><h1 id="concept-title">Choose a problem.</h1><p>${e(portfolio.person.statement)}</p><div class="problem-picker progressive-only" aria-label="Filter projects"><button type="button" data-filter="forecast" aria-controls="work" aria-pressed="false">Forecast</button><button type="button" data-filter="detect" aria-controls="work" aria-pressed="false">Detect</button><button type="button" data-filter="optimize" aria-controls="work" aria-pressed="false">Optimize</button></div><output class="filter-status" data-filter-status aria-live="polite"></output></section>
    <section class="lab-bench" id="work" aria-labelledby="bench-title"><header><span>Interactive lab / no. 0912</span><h2 id="bench-title">Pick up an instrument.</h2></header>${portfolio.projects.map((p, i) => `<article class="instrument instrument-${(i % 3) + 1}" data-problems="${p.problems.join(" ")}"><div class="instrument-visual" aria-hidden="true"><i></i><i></i><i></i><span>${p.number}</span></div><div><span>${e(p.discipline)}</span><h3>${e(p.title)}</h3><p>${e(p.summary)}</p><strong>What this proves — ${e(p.outcome)}</strong><a href="${p.href}">Run the full study ↗</a></div></article>`).join("")}</section>${proofMarkup("scoreboard")}${experienceMarkup()}`;
}

function renderFilmstrip() {
  return `<section class="film-intro" aria-labelledby="concept-title"><span>SK / RESEARCH FILMS</span><h1 id="concept-title">${portfolio.person.firstName}<br>${portfolio.person.lastName}</h1><p>${e(portfolio.person.statement)}</p><a href="#reel">Play reel ↓</a></section>
    <section class="reel" id="reel" aria-label="Selected project reel">${portfolio.projects.map((p, i) => `<article class="frame"><div class="timecode"><span>SEQ ${p.number}</span><span>00:0${i + 1}:24</span></div><div class="frame-copy"><span>${e(p.discipline)} / ${e(p.year)}</span><h2>${e(p.longTitle)}</h2><p>${e(p.summary)}</p><strong>${e(p.outcome)}</strong><a href="${p.href}">View case study ↗</a></div>${p.image ? `<figure><img src="${p.image}" alt="${e(p.imageAlt)}" width="${p.imageWidth}" height="${p.imageHeight}"></figure>` : `<div class="frame-art" aria-hidden="true"><i></i><i></i><i></i></div>`}</article>`).join("")}</section>${experienceMarkup()}`;
}

function renderMuseum() {
  return `<section class="museum-foyer" aria-labelledby="concept-title"><p>Digital exhibition · Austin 2026</p><h1 id="concept-title">Works by<br>Sriharsha Kondapalli</h1><p>${e(portfolio.person.about)}</p><a href="#rooms">Enter exhibition ↓</a></section>
    <section class="rooms" id="rooms" aria-labelledby="rooms-title"><header><span>Collection 0912</span><h2 id="rooms-title">Six works in quantitative inquiry.</h2></header>${portfolio.projects.map((p) => `<article class="room"><div class="accession"><span>SK.${p.number}.2026</span><span>${e(p.discipline)}</span></div>${p.image ? `<figure><img src="${p.image}" alt="${e(p.imageAlt)}" width="${p.imageWidth}" height="${p.imageHeight}"></figure>` : `<div class="museum-object" aria-hidden="true"><i></i></div>`}<div class="wall-label"><h3>${e(p.longTitle)}</h3><p>${e(p.summary)}</p><strong>${e(p.outcome)}</strong><a href="${p.href}">View catalogue entry ↗</a></div></article>`).join("")}</section>${proofMarkup("museum-facts")}${experienceMarkup()}`;
}

function renderBauhaus() {
  return `<section class="bauhaus-board" aria-labelledby="concept-title"><div class="shape circle" aria-hidden="true"></div><div class="shape square" aria-hidden="true"></div><div class="shape line" aria-hidden="true"></div><p>SK / SYSTEMS / 2026</p><h1 id="concept-title"><span>SRI</span><span>HARSHA</span><span>KONDA</span><span>PALLI</span></h1><p class="bauhaus-thesis">${e(portfolio.person.statement)}</p></section>
    ${proofMarkup("bauhaus-proof")}
    <section class="modules" id="work" aria-labelledby="modules-title"><header><span>10 directions / 06 studies</span><h2 id="modules-title">Form follows evidence.</h2></header>${portfolio.projects.map((p, i) => `<article class="module module-${(i % 4) + 1}"><span>${p.number}</span><h3>${e(p.title)}</h3><p>${e(p.summary)}</p><strong>${e(p.outcome)}</strong><a href="${p.href}">Open ↗</a></article>`).join("")}</section>${experienceMarkup()}`;
}

const renderers = {
  constellation: renderConstellation,
  monograph: renderMonograph,
  ledger: renderLedger,
  hypothesis: renderHypothesis,
  notes: renderNotes,
  observatory: renderObservatory,
  playground: renderPlayground,
  filmstrip: renderFilmstrip,
  museum: renderMuseum,
  bauhaus: renderBauhaus,
};

function shell(title, body, styles, bodyClass = "", extraHead = "") {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0a0a08"><title>${e(title)}</title><meta name="description" content="Ten original portfolio design directions for Sriharsha Kondapalli.">${extraHead}${styles.map((href) => `<link rel="stylesheet" href="${href}">`).join("")}</head>
<body class="${bodyClass}">${body}</body></html>`;
}

export function renderDesign(concept) {
  const currentIndex = concepts.findIndex((item) => item.slug === concept.slug);
  const previous =
    concepts[(currentIndex - 1 + concepts.length) % concepts.length];
  const next = concepts[(currentIndex + 1) % concepts.length];
  const rail = `<a class="skip-link" href="#main">Skip to content</a><header class="design-rail"><a href="../">← All directions</a><div><span>${concept.number} / 10</span><strong>${e(concept.title)}</strong></div><nav aria-label="Browse concepts"><a href="../${previous.slug}/" aria-label="Previous concept">←</a><a href="../${next.slug}/" aria-label="Next concept">→</a></nav></header>`;
  const content = renderers[concept.mode](concept);
  return shell(
    `${concept.title} — Sriharsha Kondapalli`,
    `${rail}<main id="main">${content}</main>${footerMarkup()}<script src="../runtime.js"></script>`,
    ["../shared.css", `../themes/${concept.slug}.css`],
    `theme-${concept.slug}`,
  );
}

export function renderGallery() {
  const cards = concepts
    .map(
      (concept) =>
        `<article class="gallery-card card-${concept.slug}"><a href="${concept.slug}/"><div class="card-preview" aria-hidden="true"><i></i><i></i><i></i><b>${concept.number}</b></div><div class="card-copy"><span>${concept.number} / ${e(concept.label)}</span><h2>${e(concept.title)}</h2><p>${e(concept.description)}</p><strong>Open direction ↗</strong></div></a><a class="inspiration" href="${concept.inspirationUrl}">Reference: ${e(concept.inspiration)} ↗</a></article>`,
    )
    .join("");
  return shell(
    "Ten portfolio directions — Sriharsha Kondapalli",
    `<a class="skip-link" href="#main">Skip to concepts</a><header class="gallery-header"><a href="../">SK</a><span>Design exploration / July 2026</span></header><main id="main"><section class="gallery-hero"><p>Ten original directions</p><h1>Same researcher.<br>Ten different worlds.</h1><div><p>Each concept uses the same verified portfolio content but changes the hierarchy, typography, motion, and interaction model from first principles.</p><span>Scroll to compare ↓</span></div></section><section class="gallery-grid" aria-label="Portfolio design directions">${cards}</section></main><footer class="gallery-footer"><a href="mailto:${portfolio.person.email}">${portfolio.person.email}</a><p>Original adaptations of award-winning interaction and art-direction patterns—not visual copies.</p></footer>`,
    ["gallery.css"],
    "design-gallery",
    '<meta property="og:title" content="Same researcher. Ten different worlds."><meta property="og:description" content="Ten original portfolio directions for Sriharsha Kondapalli."><meta property="og:image" content="../images/design-gallery-og.png"><meta name="twitter:card" content="summary_large_image">',
  );
}

export { concepts, portfolio };
