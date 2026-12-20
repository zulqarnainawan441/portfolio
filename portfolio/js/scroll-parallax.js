(() => {
  const visual = document.querySelector(".studio-hero__visual");
  const hero = document.querySelector(".studio-hero");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!visual || !hero) return;
  let pending = false;
  const render = () => {
    pending = false;
    if (reduced.matches || window.matchMedia("(max-width: 700px)").matches) {
      visual.style.removeProperty("--portrait-offset");
      return;
    }
    const bounds = hero.getBoundingClientRect();
    const offset = Math.max(0, Math.min(bounds.height, -bounds.top)) * .18;
    visual.style.setProperty("--portrait-offset", offset.toFixed(1) + "px");
  };
  const schedule = () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(render);
    }
  };
  window.addEventListener("scroll", schedule, { passive:true });
  window.addEventListener("resize", schedule);
  reduced.addEventListener?.("change", schedule);
  render();
})();
