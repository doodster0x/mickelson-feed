(function () {
  var btn = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");
  if (!btn || !nav) return;

  document.documentElement.classList.add("js");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  btn.addEventListener("click", function () {
    setOpen(btn.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      btn.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!nav.classList.contains("is-open")) return;
    if (btn.contains(event.target) || nav.contains(event.target)) return;
    setOpen(false);
  });

  var desktop = window.matchMedia("(min-width: 760px)");
  function closeOnDesktop() {
    if (desktop.matches) setOpen(false);
  }
  if (desktop.addEventListener) desktop.addEventListener("change", closeOnDesktop);
  else if (desktop.addListener) desktop.addListener(closeOnDesktop);
})();
