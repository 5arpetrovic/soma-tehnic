// Burger meni: otvara se preko sadržaja, zatvara na klik linka, Escape ili klik van menija.
(function () {
  "use strict";
  var btn = document.querySelector(".burger");
  var menu = document.getElementById("mobilni-meni");
  if (!btn || !menu) return;

  function setOpen(open) {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
  }

  btn.addEventListener("click", function () { setOpen(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", function (m) { if (m.matches) setOpen(false); });
})();
