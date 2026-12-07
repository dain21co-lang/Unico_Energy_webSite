(function () {
  var d = document, w = window, B = d.body, H = d.documentElement;
  H.classList.add("js");
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var hash = function (n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

  /* ── Elephant family (three generations), drawn as vertical-line halftone from a tone map ── */
  var WSW = 200, WSH = 117, SW = WSW, SH = WSH, NF = 111, NC = 10, FPS = 12, eleData = null, wcur = null;
  (function () {
    var im = new Image();
    im.onload = function () {
      var o = d.createElement("canvas"); o.width = im.naturalWidth; o.height = im.naturalHeight;
      var x = o.getContext("2d"); x.drawImage(im, 0, 0);
      try {
        var px = x.getImageData(0, 0, o.width, o.height).data, n = SW * SH, fs = [];
        for (var f = 0; f < NF; f++) {
          var a = new Uint8Array(n), ox = (f % NC) * SW, oy = Math.floor(f / NC) * SH;
          for (var y = 0; y < SH; y++) for (var xx = 0; xx < SW; xx++) a[y * SW + xx] = px[((oy + y) * o.width + ox + xx) * 4];
          fs.push(a);
        }
        eleData = fs; wcur = new Float32Array(n);
      } catch (e) {}
    };
    im.src = "/sinchon/brief/walk.webp";
  })();
  // current walking pose: two neighbouring frames blended, shared by every canvas
  var lastT = -1;
  function pose(t) {
    if (!eleData || t === lastT) return; lastT = t;
    var f = (t * FPS) % NF, i = Math.floor(f), k = f - i, A = eleData[i], Bf = eleData[(i + 1) % NF];
    for (var j = 0, n = wcur.length; j < n; j++) wcur[j] = (A[j] + (Bf[j] - A[j]) * k) / 255;
  }
  function Ele(cv, css, src) {
    var SW = src ? src.w : WSW, SH = src ? src.h : WSH;
    var c = cv.getContext("2d"), dpr = Math.min(2, w.devicePixelRatio || 1), DRIP = 26;
    var W = Math.round(css * dpr), sc = W / SW, Hh = Math.round((SH + DRIP) * sc);
    cv.width = W; cv.height = Hh;
    cv.style.width = css + "px"; cv.style.height = Math.round(Hh / dpr) + "px";
    var colw = (src && src.col || 3) * dpr, cols = Math.floor(W / colw);
    this.draw = function (p, t, color) {
      var cur; if (src) { if (!src.d) return; cur = src.d; } else { if (!eleData) return; pose(t); cur = wcur; }
      c.clearRect(0, 0, W, Hh); c.fillStyle = color;
      for (var ci = 0; ci < cols; ci++) {
        var sx = Math.min(SW - 1, Math.floor((ci + 0.5) * colw / sc)), h = hash(ci + 3), ph = Math.floor(h * 7);
        // lines rise from the ground, each column at its own pace
        var top = SH * (1 - clamp(p * 1.45 - h * 0.4)), last = -1, lim = SH * 0.93;
        var br = 1 + 0.16 * Math.sin(t * 1.1 + sx * 0.07);
        for (var sy = SH - 1; sy >= 0; sy--) {
          if (sy < top) break;
          var L = cur[sy * SW + sx];
          if (L < 0.05) continue;
          if (last < 0) last = sy;
          if (L < 0.2 && ((sy + ph) % 3) !== 0) continue;
          if (L < 0.42 && ((sy + ph) % 3) === 1) continue;
          var wd = Math.min(colw, (0.7 + L * 2.3 * br) * dpr * colw / (3 * dpr));
          c.fillRect(ci * colw + (colw - wd) / 2, sy * sc, wd, sc + 0.6);
        }
        if (last > SH * 0.93) {
          var len = (3 + h * 22) * clamp(p * 1.3 - 0.3);
          for (var k = 2; k < len; k += 2) c.fillRect(ci * colw + colw / 2 - 0.45 * dpr, (last + k) * sc, 0.9 * dpr, sc * (h > 0.5 ? 1.2 : 0.7));
        }
      }
    };
  }

  // still tone map: the family seen from the front (closing scene)
  var front = { w: 280, h: 217, d: null, col: 2.2 };
  (function () {
    var im = new Image();
    im.onload = function () {
      var o = d.createElement("canvas"); o.width = front.w; o.height = front.h;
      var x = o.getContext("2d"); x.drawImage(im, 0, 0, front.w, front.h);
      try { var px = x.getImageData(0, 0, front.w, front.h).data, a = new Float32Array(front.w * front.h); for (var i = 0; i < a.length; i++) a[i] = px[i * 4] / 255; front.d = a; } catch (e) {}
    };
    im.src = "/sinchon/brief/front.png";
  })();

  var gold = "#d6c49c", meltEl = null, bars2 = function () {};
  var c1 = d.getElementById("orb1"), c2 = d.getElementById("orb2"), c3 = d.getElementById("orb3");
  var orb1 = c1 && new Ele(c1, 200), orb2 = c2 && new Ele(c2, 208), orb3 = c3 && new Ele(c3, 290, front);
  function seen(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < w.innerHeight ? r : null; }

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
  var t0 = performance.now(), DUR = 3600, done = false, ready = false, load = d.querySelector(".load");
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
    if (p >= 1 && !ready) { ready = true; if (load) load.classList.add("ready"); }
    if (meltEl && B.classList.contains("s2") && w.scrollY < w.innerHeight * 1.4) bars2(meltEl, 1, t);
    if (B.classList.contains("s2")) {
      var vh = w.innerHeight, r2 = orb2 && seen(c2), r3 = orb3 && seen(c3);
      if (r2) orb2.draw(clamp((vh * 0.95 - r2.top) / (vh * 0.45)), t, gold);
      if (r3) orb3.draw(clamp((vh - r3.top) / (vh * 0.4)), t, gold);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  if (load) {
    var enter = function (e) { if (ready) { if (e && e.cancelable) e.preventDefault(); finish(); } };
    load.addEventListener("click", enter);
    load.addEventListener("touchend", enter, { passive: false });
    w.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") enter(); });
  }

  /* ── blinds on framed media ── */
  d.querySelectorAll(".bl").forEach(function (el) {
    var bw = d.createElement("div"); bw.className = "bw";
    for (var i = 0; i < 14; i++) { var s = d.createElement("i"); s.style.transitionDelay = (i * 35) + "ms"; bw.appendChild(s); }
    el.appendChild(bw);
  });

  /* ── room chips ── */
  d.querySelectorAll(".rooms").forEach(function (box) {
    var imgs = box.querySelectorAll(".rstage img,.rstage video"), btns = box.querySelectorAll(".chips button"), txs = box.querySelectorAll(".rtx>div");
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var cur = box.querySelector(".rstage .on"); if (cur === imgs[i]) return;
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
  var rise = d.querySelector(".jag.rise"), quotes = [].slice.call(d.querySelectorAll(".typ[data-scroll]"));
  function bars(j, k, t) { [].forEach.call(j.children, function (b) { var x = parseFloat(b.dataset.x), wv = t === undefined ? 0 : 0.035 * Math.sin(t * 1.3 + x * 9) + 0.02 * Math.sin(t * 0.7 - x * 17); b.style.transform = "scaleY(" + clamp((parseFloat(b.dataset.h) + wv) * k).toFixed(3) + ")"; }); }
  function frame() {
    if (!B.classList.contains("s2")) return;
    var vh = w.innerHeight;
    d.querySelectorAll(".rv:not(.in),.bl:not(.in),.tword:not(.in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > -300 && r.left < w.innerWidth + 200) el.classList.add("in");
    });
    if (rise) { var rr = rise.getBoundingClientRect(); bars(rise, clamp((vh - rr.top) / (vh * 0.75)) * 1.35); }
    quotes.forEach(function (quote) {
      var q = quote.getBoundingClientRect();
      if (q.bottom < -200 || q.top > vh + 200) return;
      var k = clamp((vh * 0.88 - q.top) / Math.max(vh * 0.32, q.height + vh * 0.12)), cs = quote._cs || (quote._cs = quote.querySelectorAll(".c")), n = Math.round(cs.length * k);
      if (quote._n === n) return; quote._n = n;
      for (var i = 0; i < cs.length; i++) cs[i].classList.toggle("on", i < n);
    });
  }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; frame(); }); }
  w.addEventListener("scroll", on, { passive: true });
  w.addEventListener("resize", on);
  var reel = d.querySelector(".reel"); if (reel) reel.addEventListener("scroll", on, { passive: true });
})();
