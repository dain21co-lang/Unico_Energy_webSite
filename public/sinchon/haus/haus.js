(function () {
  var d = document;
  d.documentElement.classList.add("js");

  // reveal on scroll (mask + position, no opacity). Masked elements have no
  // visible box, so positions are checked on scroll instead of observed.
  function check() {
    d.querySelectorAll(".rv:not(.in),.mk:not(.in)").forEach(function (el) {
      if (el.closest(".tp") && !el.closest(".tp.on")) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > -200) el.classList.add("in");
    });
  }
  var tick = false;
  window.addEventListener("scroll", function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; check(); });
  }, { passive: true });
  window.addEventListener("resize", check);
  setTimeout(check, 60);

  // tabs
  d.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      d.querySelectorAll(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      d.querySelectorAll(".tp").forEach(function (p) { p.classList.toggle("on", p.id === b.dataset.t); });
      var p = d.getElementById(b.dataset.t);
      p.querySelectorAll(".mk").forEach(function (m) { m.classList.add("in"); });
    });
  });

  // lazy films: load and play in view, pause out of view
  var vo = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      } else { v.pause(); }
    });
  }, { threshold: 0.5 });
  d.querySelectorAll("video[data-src]").forEach(function (v) { vo.observe(v); });
})();
