(() => {
  const links = [...document.querySelectorAll(".profile-nav a[href^='#']")];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector(".studio-header");
  if (!links.length || sections.some(section => !section)) return;

  let lockedId = "";
  let scheduled = false;
  const updateOffset = () => {
    const sticky = header && getComputedStyle(header).position === "sticky";
    const offset = sticky ? header.getBoundingClientRect().height + 16 : 16;
    document.documentElement.style.setProperty("--header-offset", offset + "px");
    return offset;
  };
  const setCurrent = id => {
    links.forEach(link => {
      if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const update = () => {
    scheduled = false;
    const offset = updateOffset();
    if (lockedId) {
      setCurrent(lockedId);
      return;
    }
    const threshold = Math.max(offset + 24, window.innerHeight * .25);
    let current = 0;
    let lastTop = -Infinity;
    sections.forEach((section, index) => {
      const top = section.getBoundingClientRect().top;
      // About and Education can share a row. Prefer the first when they overlap.
      if (top <= threshold && top > lastTop + 48) {
        current = index;
        lastTop = top;
      }
    });
    if (window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = links.length - 1;
    }
    setCurrent(sections[current].id);
  };
  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  };
  const selectHash = () => {
    const match = links.find(link => link.hash === location.hash);
    lockedId = match ? match.hash.slice(1) : "";
    if (lockedId) setCurrent(lockedId);
    else schedule();
  };
  links.forEach(link => link.addEventListener("click", () => {
    lockedId = link.hash.slice(1);
    setCurrent(lockedId);
  }));
  const release = () => { lockedId = ""; schedule(); };
  window.addEventListener("wheel", release, { passive:true });
  window.addEventListener("touchstart", release, { passive:true });
  window.addEventListener("keydown", event => {
    if (["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(event.key)) release();
  });
  window.addEventListener("scroll", schedule, { passive:true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", selectHash);
  document.querySelector(".studio-brand")?.addEventListener("click", release);
  document.querySelector(".site-footer__top")?.addEventListener("click", release);
  if (header && "ResizeObserver" in window) new ResizeObserver(schedule).observe(header);
  if (location.hash) selectHash();
  update();
})();
