/* Camping du Lac de Damazan — interactions minimales (menu mobile + apparitions) */
(function () {
  "use strict";

  /* Menu mobile */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav-principale");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouverte");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("ouverte")) {
        nav.classList.remove("ouverte");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* Apparition douce au défilement (désactivée si reduced-motion) */
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cibles = document.querySelectorAll(".reveal");
  if (!reduit && "IntersectionObserver" in window && cibles.length) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    cibles.forEach(function (c) { obs.observe(c); });
  } else {
    cibles.forEach(function (c) { c.classList.add("visible"); });
  }
})();
