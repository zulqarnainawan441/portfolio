(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const root = document.documentElement;
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  let framePending = false;
  const updateProgress = () => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    framePending = false;
  };
  const scheduleProgress = () => {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(updateProgress);
    }
  };
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  window.addEventListener("load", scheduleProgress);
  updateProgress();

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pendingCard = null;
    let pointerX = 0;
    let pointerY = 0;
    let pointerFrame = false;
    document.addEventListener("pointermove", event => {
      const card = event.target.closest?.(".project-card");
      if (!card) return;
      pendingCard = card;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;
      pointerFrame = true;
      window.requestAnimationFrame(() => {
        if (pendingCard) {
          const bounds = pendingCard.getBoundingClientRect();
          pendingCard.style.setProperty("--pointer-x", `${pointerX - bounds.left}px`);
          pendingCard.style.setProperty("--pointer-y", `${pointerY - bounds.top}px`);
        }
        pointerFrame = false;
      });
    }, { passive: true });
  }

  reducedMotion.addEventListener?.("change", event => {
    if (event.matches) {
      root.classList.remove("motion-ready");
      document.querySelector(".intro-motion")?.remove();
      progress.remove();
    }
  });
})();
