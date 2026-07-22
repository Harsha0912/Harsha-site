/** Progressive interactions shared by the ten design concepts. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const revealItems = [
    ...document.querySelectorAll("main section, main article"),
  ];
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px" },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      document.body.dataset.mode = button.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
  });

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const filterStatus = document.querySelector("[data-filter-status]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("aria-pressed") !== "true";
      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(selected && item === button));
      });
      const filter = selected ? button.dataset.filter : null;
      let visible = 0;
      document.querySelectorAll("[data-problems]").forEach((project) => {
        const matches =
          !filter || project.dataset.problems.split(" ").includes(filter);
        project.hidden = !matches;
        if (matches) visible += 1;
      });
      if (filterStatus)
        filterStatus.textContent = filter
          ? `${visible} studies match ${filter}. Select again to show all.`
          : "All six studies shown.";
    });
  });

  const cleanToggle = document.querySelector("[data-toggle-clean]");
  cleanToggle?.addEventListener("click", (event) => {
    const clean = document.body.classList.toggle("clean-reading");
    event.currentTarget.setAttribute("aria-pressed", String(clean));
  });

  const commandInput = document.querySelector("[data-command-input]");
  const commandOutput = document.querySelector("[data-command-output]");
  const commands = {
    help: "Commands: work, about, contact",
    work: "#work",
    about: "#experience",
    contact: "#contact",
  };

  commandInput?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const command = event.currentTarget.value.trim().toLowerCase();
    const result = commands[command];
    if (result?.startsWith("#"))
      document.querySelector(result)?.scrollIntoView();
    if (commandOutput)
      commandOutput.textContent = result || "Unknown command — type help";
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      commandInput &&
      document.activeElement !== commandInput
    ) {
      event.preventDefault();
      commandInput.focus();
    }
  });
})();
