(function () {
  var d = document, w = window;
  d.documentElement.classList.add("js");
  var wrap = d.querySelector(".wrap");

  // menu
  var mb = d.querySelector(".mb");
  function setMenu(o) { wrap.classList.toggle("open", o); mb.setAttribute("aria-expanded", o ? "true" : "false"); }
  mb.addEventListener("click", function () { setMenu(!wrap.classList.contains("open")); });
  d.querySelectorAll(".menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  // tabs with wipe
  d.querySelectorAll(".tabbox").forEach(function (box) {
    var imgs = box.querySelectorAll(".stage img"), btns = box.querySelectorAll(".tabs button"), txs = box.querySelectorAll(".tabtx>div");
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var cur = box.querySelector(".stage img.on");
        if (cur === imgs[i]) return;
        imgs.forEach(function (m) { m.classList.remove("was"); });
        cur.classList.remove("on"); cur.classList.add("was");
        imgs[i].classList.add("on");
        btns.forEach(function (x, k) { x.setAttribute("aria-selected", k === i ? "true" : "false"); });
        txs.forEach(function (x, k) { x.classList.toggle("on", k === i); });
      });
    });
  });

  // hero tile films: loaded only after the page has finished loading, each starting at a different moment
  w.addEventListener("load", function () {
    setTimeout(function () {
      d.querySelectorAll("video.tv").forEach(function (v, i) {
        v.addEventListener("loadedmetadata", function () { try { v.currentTime = (i * 2.5) % (v.duration || 10); } catch (e) {} }, { once: true });
      });
    }, 600);
  });

  // typed cards: letters appear one by one, like typing, when the card comes into view
  var typed = [].slice.call(d.querySelectorAll(".card .disp"));
  typed.forEach(function (el) {
    var out = d.createDocumentFragment();
    [].slice.call(el.childNodes).forEach(function (nd) {
      if (nd.nodeType === 3) nd.textContent.split("").forEach(function (ch) { var sp = d.createElement("span"); sp.className = "ch"; sp.textContent = ch; out.appendChild(sp); });
      else out.appendChild(nd.cloneNode(true));
    });
    el.textContent = ""; el.appendChild(out); el.classList.add("ty");
  });
  function typeRun(el) {
    if (el._t) return; el._t = true;
    var cs = el.querySelectorAll(".ch"), i = 0;
    (function step() {
      if (i > 0) cs[i - 1].classList.remove("cur");
      if (i >= cs.length) return;
      cs[i].classList.add("on", "cur"); var c = cs[i].textContent; i++;
      setTimeout(step, c === "." || c === "," ? 320 : c === " " ? 40 : 62);
    })();
  }

  // lazy films
  var vo = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else v.pause();
    });
  }, { threshold: 0.35 });
  d.querySelectorAll("video[data-src]").forEach(function (v) { vo.observe(v); });

  // scroll-driven: reveals, parallax, cover zoom, pinned numbers
  var pars = [].slice.call(d.querySelectorAll("[data-par]"));
  var zooms = [].slice.call(d.querySelectorAll("[data-zoom]"));
  var pins = [].slice.call(d.querySelectorAll(".pin"));
  var cols = d.querySelector(".mosaic");
  var pimg = d.getElementById("pimg");

  function frame() {
    var vh = w.innerHeight;
    d.querySelectorAll(".ln:not(.in),.rv:not(.in),.mk:not(.in)").forEach(function (el) {
      var r = (el.classList.contains("ln") ? el : el).getBoundingClientRect();
      var top = el.classList.contains("mk") ? r.top : r.top;
      if (top < vh * 0.9 && r.bottom > -300) el.classList.add("in");
    });
    typed.forEach(function (el) { if (el._t) return; var r = el.getBoundingClientRect(); if (r.top < vh * 0.78 && r.bottom > 0) typeRun(el); });
    pars.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var k = parseFloat(el.dataset.par), c = (r.top + r.height / 2 - vh / 2);
      var m = el.firstElementChild;
      if (m) m.style.transform = "translateY(" + (c * k * -0.5).toFixed(1) + "px) scale(1.16)";
    });
    zooms.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.transform = "translateY(" + ((p - 0.5) * 60).toFixed(1) + "px) scale(" + (1.12 - p * 0.1).toFixed(3) + ")";
    });
    if (pimg) {
      var pr = pimg.parentElement.getBoundingClientRect();
      if (pr.bottom > 0 && pr.top < vh) {
        var pp = Math.min(1, Math.max(0, (vh - pr.top) / (pr.height)));
        pimg.style.transform = "translateY(" + ((1 - pp) * 12).toFixed(1) + "%) scale(" + (1 + pp * 0.1).toFixed(3) + ")";
      }
    }
    if (cols) {
      var y = w.scrollY;
      if (y < vh * 1.2) cols.style.transform = "translate(-50%,-50%) rotate(-27deg) translateY(" + (y * -0.18).toFixed(1) + "px) scale(" + (1 + y / vh * 0.12).toFixed(3) + ")";
    }
    pins.forEach(function (pin) {
      var r = pin.getBoundingClientRect(), n = parseInt(pin.dataset.n, 10);
      var p = Math.min(0.999, Math.max(0, -r.top / (r.height - vh)));
      var idx = Math.floor(p * n);
      if (pin.__i === idx) return; pin.__i = idx;
      pin.querySelectorAll(".np").forEach(function (el, i) {
        el.classList.toggle("on", i === idx);
        el.classList.toggle("prev", i < idx);
      });
      pin.querySelectorAll(".dots i").forEach(function (el, i) { el.classList.toggle("on", i === idx); });
    });
  }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; frame(); }); }
  w.addEventListener("scroll", on, { passive: true });
  w.addEventListener("resize", on);
  setTimeout(frame, 80);
  w.addEventListener("load", frame);
})();
