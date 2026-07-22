/**
 * Sriharsha Kondapalli — portfolio interactions
 * Progressive navigation, reveals, and desktop project preview.
 */

(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const revealElements = [...document.querySelectorAll("[data-reveal]")];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.forEach((entry, index) => {
          entry.target.style.transitionDelay = `${index * 90}ms`;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px" },
    );
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const projectData = {
    prosperity: {
      label: "Trading systems / 2023",
      copy: "Mean reversion, momentum, pairs trading, and inventory control under live competition constraints.",
      className: "preview-prosperity",
      image: "images/prosperity.png",
      alt: "IMC Prosperity trading interface",
    },
    litigation: {
      label: "Research leadership / Ongoing",
      copy: "Court cases, GPT-4 extraction, CRSP and Compustat data, structured into testable market signals.",
      className: "preview-litigation",
    },
    lazy: {
      label: "Financial ML / 2023",
      copy: "SEC filings cleaned, compared, and backtested to isolate changes associated with future returns.",
      className: "preview-lazy",
    },
    enterprise: {
      label: "Private AI / 2024",
      copy: "A locally hosted H2O-GPT interface let engineers search and summarize internal PDFs without external APIs.",
      className: "preview-enterprise",
    },
  };

  const projectSystem = document.querySelector("[data-project-system]");
  if (projectSystem) {
    const rows = [...projectSystem.querySelectorAll("[data-project]")];
    const visual = projectSystem.querySelector("[data-preview-visual]");
    const label = projectSystem.querySelector("[data-preview-label]");
    const copy = projectSystem.querySelector("[data-preview-copy]");

    const selectProject = (key) => {
      const project = projectData[key];
      if (!project || !visual || !label || !copy) return;
      rows.forEach((row) =>
        row.classList.toggle("is-active", row.dataset.project === key),
      );
      visual.className = `preview-visual ${project.className}`;
      visual.replaceChildren();
      if (project.image) {
        const image = new Image();
        image.src = project.image;
        image.alt = project.alt;
        image.width = 1400;
        image.height = 1162;
        visual.append(image);
      }
      label.textContent = project.label;
      copy.textContent = project.copy;
    };

    rows.forEach((row) => {
      row.addEventListener("mouseenter", () =>
        selectProject(row.dataset.project),
      );
      row.addEventListener("focus", () => selectProject(row.dataset.project));
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  let ticking = false;

  function updateScrollState() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 24);
    const position = window.scrollY + 180;
    let current = "";
    sections.forEach((section) => {
      if (position >= section.offsetTop) current = section.id;
    });
    navLinks.forEach((link) =>
      link.classList.toggle("active", link.hash === `#${current}`),
    );
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    },
    { passive: true },
  );
  updateScrollState();

  const localTime = document.getElementById("localTime");
  if (localTime) {
    const time = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());
    localTime.textContent = `${time} CT`;
  }
})();
