/** Shared, progressively enhanced mobile navigation. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const hamburger = document.getElementById("hamburger");
  const mobileOverlay = document.getElementById("mobileOverlay");
  if (!hamburger || !mobileOverlay) return;

  const pageRegions = [...document.querySelectorAll("main, footer, .nav-logo")];
  const overlayLinks = [...mobileOverlay.querySelectorAll("a[href]")];
  const focusLoop = [hamburger, ...overlayLinks];
  let restoreFocusTo = hamburger;

  function setMenu(open) {
    const wasOpen = hamburger.getAttribute("aria-expanded") === "true";
    if (!open && !wasOpen) return;
    if (open) restoreFocusTo = document.activeElement || hamburger;
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileOverlay.classList.toggle("open", open);
    mobileOverlay.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    pageRegions.forEach((region) => {
      region.inert = open;
      if (open) region.setAttribute("aria-hidden", "true");
      else region.removeAttribute("aria-hidden");
    });

    if (open) {
      window.setTimeout(() => overlayLinks[0]?.focus(), 190);
    } else if (document.activeElement !== restoreFocusTo) {
      restoreFocusTo.focus();
    }
  }

  hamburger.addEventListener("click", () => {
    setMenu(hamburger.getAttribute("aria-expanded") !== "true");
  });

  overlayLinks.forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (hamburger.getAttribute("aria-expanded") !== "true") return;
    if (event.key === "Escape") {
      event.preventDefault();
      setMenu(false);
      return;
    }
    if (event.key !== "Tab") return;

    const currentIndex = focusLoop.indexOf(document.activeElement);
    const nextIndex = event.shiftKey
      ? (currentIndex - 1 + focusLoop.length) % focusLoop.length
      : (currentIndex + 1) % focusLoop.length;
    event.preventDefault();
    focusLoop[nextIndex].focus();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1000) setMenu(false);
  });
})();
