(function () {
  var d = document, w = window, B = d.body, H = d.documentElement;
  H.classList.add("js");
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var hash = function (n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

  /* ── The Orbit of Life: pearl, ribbon, three rings, drawn as vertical-line halftone ── */
  function Orb(cv, css) {
    var S = 150, off = d.createElement("canvas"); off.width = off.height = S;
    var o = off.getContext("2d", { willReadFrequently: true }), c = cv.getContext("2d");
    var dpr = Math.min(2, w.devicePixelRatio || 1);
    cv.width = cv.height = Math.round(css * dpr);
    var RINGS = [{ R: 46, ax: 1.2, ay: 0.2, sp: 0.5 }, { R: 54, ax: -0.95, ay: 1.0, sp: -0.38 }, { R: 62, ax: 0.5, ay: -1.2, sp: 0.28 }];
    function proj(x, y, z) { var f = 1 / (1 - z / 420); return [S / 2 + x * f, S / 2 + y * f, z]; }
    function rot(p, ax, ay) {
      var y = p[1] * Math.cos(ax) - p[2] * Math.sin(ax), z = p[1] * Math.sin(ax) + p[2] * Math.cos(ax);
      var x = p[0] * Math.cos(ay) + z * Math.sin(ay); z = -p[0] * Math.sin(ay) + z * Math.cos(ay);
      return [x, y, z];
    }
    function seg(a, b, wd, al) { o.globalAlpha = al; o.lineWidth = wd; o.beginPath(); o.moveTo(a[0], a[1]); o.lineTo(b[0], b[1]); o.stroke(); }
    function ring(r, k, t, front) {
      var n = 90, end = Math.floor(n * k), prev = null;
      for (var i = 0; i <= end; i++) {
        var a = i / n * Math.PI * 2, p = rot([r.R * Math.cos(a), r.R * Math.sin(a), 0], r.ax, r.ay + t * r.sp), q = proj(p[0], p[1], p[2]);
        if (prev && (q[2] >= 0) === front) { var dz = (q[2] + r.R) / (2 * r.R); seg(prev, q, 1.6 + 2.2 * dz, 0.35 + 0.65 * dz); }
        prev = q;
      }
    }
    function ribbon(k, t, front) {
      var n = 120, end = Math.floor(n * k), prev = null;
      for (var i = 0; i <= end; i++) {
        var u = i / n * Math.PI * 2.5, rr = 27 + 9 * Math.sin(3 * u + t * 0.7);
        var p = rot([rr * Math.cos(u + t * 0.35), 15 * Math.sin(2 * u - t * 0.8), rr * Math.sin(u + t * 0.35)], 0.38, 0), q = proj(p[0], p[1], p[2]);
        if (prev && (q[2] >= 0) === front) { var dz = (q[2] + 36) / 72; seg(prev, q, 2.5 + 4.5 * Math.abs(Math.sin(u * 1.5 + t * 0.5)), 0.3 + 0.6 * dz); }
        prev = q;
      }
    }
    this.draw = function (p, t, color) {
      o.clearRect(0, 0, S, S); o.strokeStyle = "#fff"; o.lineCap = "round";
      var pk = clamp(p / 0.2), rk = clamp((p - 0.18) / 0.34);
      var ks = RINGS.map(function (_, i) { return clamp((p - 0.5 - i * 0.1) / 0.22); });
      RINGS.forEach(function (r, i) { if (ks[i] > 0) ring(r, ks[i], t, false); });
      if (rk > 0) ribbon(rk, t, false);
      if (pk > 0) {
        var g = o.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, 24 * pk);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.36, "rgba(255,255,255,.95)"); g.addColorStop(0.42, "rgba(255,255,255,.3)"); g.addColorStop(1, "rgba(255,255,255,0)");
        o.globalAlpha = 1; o.fillStyle = g; o.beginPath(); o.arc(S / 2, S / 2, 24 * pk, 0, 7); o.fill();
      }
      if (rk > 0) ribbon(rk, t, true);
      RINGS.forEach(function (r, i) { if (ks[i] > 0) ring(r, ks[i], t, true); });
      // halftone: vertical strokes per column, with a little drip under the shape
      var im = o.getImageData(0, 0, S, S).data, W = cv.width, sc = W / S, colw = 3 * dpr, cols = Math.floor(W / colw);
      c.clearRect(0, 0, W, W); c.fillStyle = color;
      for (var ci = 0; ci < cols; ci++) {
        var sx = Math.min(S - 1, Math.floor((ci + 0.5) * colw / sc)), last = -1, lastL = 0, h = hash(ci + 3);
        for (var sy = 0; sy < S; sy++) {
          var L = im[(sy * S + sx) * 4 + 3] / 255;
          if (L < 0.14) continue;
          if (L < 0.5 && ((sy + Math.floor(h * 7)) % 3) === 0) continue;
          c.fillRect(ci * colw, sy * sc, (0.9 + L * 1.5) * dpr, sc + 0.6);
          last = sy; lastL = L;
        }
        if (last > 0) {
          var len = (4 + h * 20) * clamp(p * 1.4);
          for (var k = 2; k < len; k += 2) c.fillRect(ci * colw, (last + k) * sc, 0.9 * dpr, sc * (h > 0.5 ? 1.2 : 0.7));
        }
      }
    };
  }

  var gold = "#d6c49c", meltEl = null, bars2 = function () {};
  var c1 = d.getElementById("orb1"), c2 = d.getElementById("orb2");
  var orb1 = c1 && new Orb(c1, 200), orb2 = c2 && new Orb(c2, 300);

  /* ── jagged stripe bands ── */
  d.querySelectorAll(".jag").forEach(function (j) {
    var n = parseInt(j.dataset.n, 10) || 60, up = j.classList.contains("rise");
    for (var i = 0; i < n; i++) {
      var b = d.createElement("i"), x = i / (n - 1);
      // diagonal comb: tops follow a slope in small stair-steps, with a little jitter
      var slope = up ? 0.26 + 0.62 * x : 0.92 - 0.5 * x;
      var h = Math.round(slope / 0.035) * 0.035 + (hash(i + (up ? 40 : 7)) - 0.5) * 0.05;
      b.dataset.h = h.toFixed(3); b.dataset.x = x.toFixed(3);
      b.style.setProperty("--d1", (18 + hash(i + 91) * 52).toFixed(0) + "%");
      b.style.setProperty("--d2", (4 + hash(i + 17) * 16).toFixed(0) + "%");
      b.style.transform = "scaleY(" + b.dataset.h + ")"; j.appendChild(b);
    }
  });
  var lb = d.querySelector(".lb");
  if (lb) for (var i = 0; i < 18; i++) { var s = d.createElement("i"); s.style.transitionDelay = ((17 - i) * 32) + "ms"; lb.appendChild(s); }

  /* ── typed lines: split into characters ── */
  d.querySelectorAll(".typ").forEach(function (el) {
    var out = d.createDocumentFragment();
    [].slice.call(el.childNodes).forEach(function (nd) {
      if (nd.nodeType === 3) nd.textContent.split("").forEach(function (ch) { var sp = d.createElement("span"); sp.className = "c"; sp.textContent = ch; out.appendChild(sp); });
      else out.appendChild(nd.cloneNode(true));
    });
    el.textContent = ""; el.appendChild(out);
  });
  function typeAuto(el, ms) {
    var cs = el.querySelectorAll(".c"), i = 0;
    (function step() { if (i < cs.length) { cs[i++].classList.add("on"); setTimeout(step, ms); } })();
  }

  /* ── intro sequence ── */
  var t0 = performance.now(), DUR = 4600, done = false, load = d.querySelector(".load");
  H.classList.add("lock");
  function finish() {
    if (done) return; done = true;
    B.classList.add("zoom");
    setTimeout(function () { B.classList.add("s2"); H.classList.remove("lock"); }, 420);
    setTimeout(function () { B.classList.add("s3"); d.querySelectorAll(".typ[data-auto]").forEach(function (el) { typeAuto(el, 55); }); }, 2300);
    setTimeout(function () { B.classList.add("s4"); if (load) load.style.display = "none"; frame(); }, 3200);
  }
  var pctEl = d.querySelector(".pct b");
  function loop(now) {
    var p = clamp((now - t0) / DUR), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, t = now / 1000;
    if (!done || !B.classList.contains("s4")) { if (orb1) orb1.draw(e, t, gold); if (pctEl) pctEl.textContent = Math.round(p * 100); }
    if (p >= 1) finish();
    if (meltEl && B.classList.contains("s2") && w.scrollY < w.innerHeight * 1.1) bars2(meltEl, 0.62 + clamp(w.scrollY / w.innerHeight) * 0.75, t);
    if (orb2 && B.classList.contains("s2")) {
      var r = c2.getBoundingClientRect();
      if (r.bottom > 0 && r.top < w.innerHeight) orb2.draw(1, t, gold);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  setTimeout(finish, DUR + 1500);

  /* ── blinds on framed media ── */
  d.querySelectorAll(".bl").forEach(function (el) {
    var bw = d.createElement("div"); bw.className = "bw";
    for (var i = 0; i < 14; i++) { var s = d.createElement("i"); s.style.transitionDelay = (i * 35) + "ms"; bw.appendChild(s); }
    el.appendChild(bw);
  });

  /* ── room chips ── */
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

  /* ── faq: one open at a time ── */
  var ds = d.querySelectorAll(".qa details");
  ds.forEach(function (x) { x.addEventListener("toggle", function () { if (x.open) ds.forEach(function (y) { if (y !== x) y.open = false; }); }); });

  /* ── lazy films ── */
  var vo = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  d.querySelectorAll("video[data-src]").forEach(function (v) { vo.observe(v); });

  /* ── scroll-driven: reveals, typed quote, stripe bands ── */
  var melt = d.querySelector(".jag.melt"); meltEl = melt; bars2 = bars;
  var rise = d.querySelector(".jag.rise"), quote = d.querySelector(".typ[data-scroll]");
  function bars(j, k, t) { [].forEach.call(j.children, function (b) { var x = parseFloat(b.dataset.x), wv = t === undefined ? 0 : 0.035 * Math.sin(t * 1.3 + x * 9) + 0.02 * Math.sin(t * 0.7 - x * 17); b.style.transform = "scaleY(" + clamp((parseFloat(b.dataset.h) + wv) * k).toFixed(3) + ")"; }); }
  function frame() {
    if (!B.classList.contains("s2")) return;
    var vh = w.innerHeight;
    d.querySelectorAll(".rv:not(.in),.bl:not(.in),.tword:not(.in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > -300 && r.left < w.innerWidth + 200) el.classList.add("in");
    });
    if (rise) { var rr = rise.getBoundingClientRect(); bars(rise, clamp((vh - rr.top) / (vh * 0.75)) * 1.35); }
    if (quote) {
      var q = quote.getBoundingClientRect(), k = clamp((vh * 0.86 - q.top) / (vh * 0.5)), cs = quote.querySelectorAll(".c"), n = Math.round(cs.length * k);
      for (var i = 0; i < cs.length; i++) cs[i].classList.toggle("on", i < n);
    }
  }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; frame(); }); }
  w.addEventListener("scroll", on, { passive: true });
  w.addEventListener("resize", on);
  var reel = d.querySelector(".reel"); if (reel) reel.addEventListener("scroll", on, { passive: true });
})();
