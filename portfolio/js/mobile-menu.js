(() => {
  const button = document.querySelector(".studio-menu-toggle");
  const nav = document.querySelector("#studio-nav");
  if (!button || !nav) return;
  const mobile = window.matchMedia("(max-width: 700px)");
  const close = () => {
    button.setAttribute("aria-expanded","false");
    button.setAttribute("aria-label","Open navigation menu");
    nav.removeAttribute("data-open");
  };
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-expanded") === "true") { close(); return; }
    button.setAttribute("aria-expanded","true");
    button.setAttribute("aria-label","Close navigation menu");
    nav.setAttribute("data-open","");
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      close(); button.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !button.contains(event.target)) close();
  });
  mobile.addEventListener?.("change", close);
})();
