(function () {
  var d = document, w = window;
  d.documentElement.classList.add("js");

  // loader: count to 100, then lift the curtain
  var load = d.querySelector(".load"), num = load && load.querySelector(".pct b"), t0 = Date.now(), DUR = 1700;
  function count() {
    var p = Math.min(1, (Date.now() - t0) / DUR);
    if (num) num.textContent = Math.round(p * 100);
    if (p < 1) requestAnimationFrame(count);
    else { load.classList.add("done"); setTimeout(frame, 300); }
  }
  if (load) requestAnimationFrame(count);
  setTimeout(function () { if (load) load.classList.add("done"); }, 4000);

  // blinds: add vertical slats over every .bl
  d.querySelectorAll(".bl").forEach(function (el) {
    var bw = d.createElement("div"); bw.className = "bw";
    for (var i = 0; i < 14; i++) { var s = d.createElement("i"); s.style.transitionDelay = (i * 35) + "ms"; bw.appendChild(s); }
    el.appendChild(bw);
  });

  // room chips
  d.querySelectorAll(".rooms").forEach(function (box) {
    var imgs = box.querySelectorAll(".rstage img"), btns = box.querySelectorAll(".chips button"), txs = box.querySelectorAll(".rtx>div");
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var cur = box.querySelector(".rstage img.on"); if (cur === imgs[i]) return;
        imgs.forEach(function (m) { m.classList.remove("was"); });
        cur.classList.remove("on"); cur.classList.add("was"); imgs[i].classList.add("on");
        btns.forEach(function (x, k) { x.setAttribute("aria-selected", k === i ? "true" : "false"); });
        txs.forEach(function (x, k) { x.classList.toggle("on", k === i); });
      });
    });
  });

  // faq: one open at a time
  var ds = d.querySelectorAll(".qa details");
  ds.forEach(function (x) { x.addEventListener("toggle", function () { if (x.open) ds.forEach(function (y) { if (y !== x) y.open = false; }); }); });

  // lazy films
  var vo = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  d.querySelectorAll("video[data-src]").forEach(function (v) { vo.observe(v); });

  // reveals
  function frame() {
    if (load && !load.classList.contains("done")) return;
    var vh = w.innerHeight;
    d.querySelectorAll(".rv:not(.in),.bl:not(.in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > -300 && r.right > 0 && r.left < w.innerWidth + 200) el.classList.add("in");
    });
  }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; frame(); }); }
  w.addEventListener("scroll", on, { passive: true });
  w.addEventListener("resize", on);
  var reel = d.querySelector(".reel"); if (reel) reel.addEventListener("scroll", on, { passive: true });
})();
