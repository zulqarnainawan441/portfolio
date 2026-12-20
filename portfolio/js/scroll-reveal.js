(() => {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches || !("IntersectionObserver" in window)) return;

  const selector = [
    ".studio-stack",
    ".resume-wrapper > section",
    "main > .section .section__header",
    "main > .section .project-card",
    "main > .section .skill-category-card",
    "main > .section .service-card",
    "main > .section .education-card",
    "main > .section .about-block",
    "main > .section .contact__details",
    "main > .section .contact__cta-panel",
    ".site-footer__inner"
  ].join(",");
  const targets = [...document.querySelectorAll(selector)];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("scroll-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold:0, rootMargin:"0px 0px -8% 0px" });

  targets.forEach((element, index) => {
    // Reveal each visual group once, without animating its children twice.
    if (element.parentElement?.closest(selector)) return;
    if (element.getBoundingClientRect().top < window.innerHeight * .92) return;
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", (index % 3) * 65 + "ms");
    observer.observe(element);
  });
  preference.addEventListener?.("change", event => {
    if (!event.matches) return;
    observer.disconnect();
    document.querySelectorAll(".scroll-reveal").forEach(element => {
      element.classList.add("scroll-revealed");
    });
  });
})();
