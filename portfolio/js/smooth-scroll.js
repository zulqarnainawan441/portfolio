(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
  let target = window.scrollY;
  let position = window.scrollY;
  let frame = 0;
  let previousTime = 0;

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    target = window.scrollY;
    position = window.scrollY;
  };
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const tick = time => {
    const elapsed = previousTime ? Math.min(32, time - previousTime) : 16;
    previousTime = time;
    target = Math.max(0, Math.min(maxScroll(), target));
    const distance = target - position;
    if (Math.abs(distance) < 1) {
      window.scrollTo({ top:target, behavior:"instant" });
      stop();
      return;
    }
    position += distance * (1 - Math.exp(-elapsed / 85));
    window.scrollTo({ top:position, behavior:"instant" });
    frame = requestAnimationFrame(tick);
  };
  const hasScrollableParent = (node, direction) => {
    for (let el = node instanceof Element ? node : null;
         el && el !== document.body && el !== document.documentElement;
         el = el.parentElement) {
      const style = getComputedStyle(el);
      if (!/(auto|scroll)/.test(style.overflowY) || el.scrollHeight <= el.clientHeight) continue;
      if (direction < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
    }
    return false;
  };
  window.addEventListener("wheel", event => {
    if (reduced.matches || !desktop.matches || !event.cancelable ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.body.classList.contains("case-modal-open") ||
        hasScrollableParent(event.target, event.deltaY)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    const delta = event.deltaY * unit;
    if (!frame) target = position = window.scrollY;
    const nextTarget = Math.max(0, Math.min(maxScroll(), target + delta));
    if (nextTarget === target && !frame) return;
    event.preventDefault();
    target = nextTarget;
    if (!frame) frame = requestAnimationFrame(tick);
  }, { passive:false });
  // Let direct navigation, touch, keyboard and dialogs take control immediately.
  ["pointerdown", "touchstart", "keydown", "hashchange", "resize"].forEach(type => {
    window.addEventListener(type, stop, { passive:true });
  });
  reduced.addEventListener?.("change", stop);
})();
