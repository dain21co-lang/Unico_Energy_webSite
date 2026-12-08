(function () {
  var d = document, w = window, B = d.body, H = d.documentElement;
  H.classList.add("js");
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var hash = function (n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

  /* ── Elephant family (three generations): walking frames drawn as vertical-line halftone ── */
  var FPS = 12;
  function Walk(url, sw, sh, nf, nc, col) {
    var src = { w: sw, h: sh, d: null, col: col || 3 }, frames = null, lastT = -1, im = new Image();
    im.onload = function () {
      var o = d.createElement("canvas"); o.width = im.naturalWidth; o.height = im.naturalHeight;
      var x = o.getContext("2d"); x.drawImage(im, 0, 0);
      try {
        var px = x.getImageData(0, 0, o.width, o.height).data, n = sw * sh, fs = [];
        for (var f = 0; f < nf; f++) {
          var a = new Uint8Array(n), ox = (f % nc) * sw, oy = Math.floor(f / nc) * sh;
          for (var y = 0; y < sh; y++) for (var xx = 0; xx < sw; xx++) a[y * sw + xx] = px[((oy + y) * o.width + ox + xx) * 4];
          fs.push(a);
        }
        frames = fs; src.d = new Float32Array(n);
      } catch (e) {}
    };
    im.src = url;
    // current pose: two neighbouring frames blended
    src.pose = function (t) {
      if (!frames || t === lastT) return; lastT = t;
      var f = (t * FPS) % nf, i = Math.floor(f), k = f - i, A = frames[i], Bf = frames[(i + 1) % nf], cur = src.d;
      for (var j = 0, n = cur.length; j < n; j++) cur[j] = (A[j] + (Bf[j] - A[j]) * k) / 255;
    };
    return src;
  }
  function Still(url, sw, sh, col) {
    var src = { w: sw, h: sh, d: null, col: col || 3, pose: function () {} }, im = new Image();
    im.onload = function () {
      var o = d.createElement("canvas"); o.width = sw; o.height = sh; var x = o.getContext("2d"); x.drawImage(im, 0, 0, sw, sh);
      try { var px = x.getImageData(0, 0, sw, sh).data, a = new Float32Array(sw * sh); for (var i = 0; i < a.length; i++) a[i] = px[i * 4] / 255; src.d = a; } catch (e) {}
    };
    im.src = url; return src;
  }
  var walk = Walk("/sinchon/brief/walk.webp", 200, 117, 111, 10), front = Walk("/sinchon/brief/front-walk.webp", 250, 177, 111, 10, 2.2);
  function Ele(cv, css, src) {
    var SW = src.w, SH = src.h;
    var c = cv.getContext("2d"), dpr = Math.min(2, w.devicePixelRatio || 1), DRIP = 26;
    var W = Math.round(css * dpr), sc = W / SW, Hh = Math.round((SH + DRIP) * sc);
    cv.width = W; cv.height = Hh;
    cv.style.width = css + "px"; cv.style.height = Math.round(Hh / dpr) + "px";
    var colw = src.col * dpr, cols = Math.floor(W / colw), thick = src.col / 3;
    this.draw = function (p, t, color) {
      if (!src.d) return; src.pose(t); var cur = src.d;
      c.clearRect(0, 0, W, Hh);
      /* 연필 소묘: 밝기에 따라 빗금을 겹쳐 긋고, 가장자리는 점선 윤곽으로 */
      var s = Math.max(1, Math.round(2.6 * dpr / sc)), g = s * sc, A = [[], [], []], E = [];
      for (var sx = 0; sx < SW; sx += s) {
        var h = hash(sx + 3), top = SH * (1 - clamp(p * 1.45 - h * 0.4)), last = -1;
        for (var sy = SH - 1; sy >= 0; sy -= s) {
          if (sy < top) break;
          var L = cur[sy * SW + sx];
          if (L < 0.06) continue;
          if (last < 0) last = sy;
          var x = (sx + 0.5 * s) * sc + (hash(sx * 7.1 + sy * 3.3) - 0.5) * g * 0.5, y = (sy + 0.5 * s) * sc + (hash(sx * 1.7 + sy * 9.1) - 0.5) * g * 0.5, r = g * (0.55 + 0.5 * L);
          var b = L < 0.35 ? 0 : L < 0.65 ? 1 : 2;
          A[b].push(x - r, y + r, x + r, y - r);
          if (L > 0.5) A[b > 0 ? b - 1 : 0].push(x - r * 0.8, y - r * 0.8, x + r * 0.8, y + r * 0.8);
          var l = sx >= s ? cur[sy * SW + sx - s] : 0, rr = sx + s < SW ? cur[sy * SW + sx + s] : 0, u = sy >= s ? cur[(sy - s) * SW + sx] : 0, dn = sy + s < SH ? cur[(sy + s) * SW + sx] : 0;
          if (l < 0.06 || rr < 0.06 || u < 0.06 || dn < 0.06) E.push(x, y);
        }
        if (last > SH * 0.93) { var len = (3 + h * 22) * clamp(p * 1.3 - 0.3); if (len > 2 && h > 0.45) A[0].push((sx + 0.5) * sc, (last + 2) * sc, (sx + 0.5) * sc, (last + len) * sc); }
      }
      c.strokeStyle = color; c.fillStyle = color; c.lineCap = "round";
      var al = [0.4, 0.62, 0.88], lw = [0.7, 0.85, 1];
      for (var k = 0; k < 3; k++) {
        c.globalAlpha = al[k]; c.lineWidth = lw[k] * dpr; c.beginPath();
        for (var i = 0, a = A[k]; i < a.length; i += 4) { c.moveTo(a[i], a[i + 1]); c.lineTo(a[i + 2], a[i + 3]); }
        c.stroke();
      }
      c.globalAlpha = 0.95;
      for (var e2 = 0; e2 < E.length; e2 += 2) c.fillRect(E[e2] - 0.65 * dpr, E[e2 + 1] - 0.65 * dpr, 1.3 * dpr, 1.3 * dpr);
      c.globalAlpha = 1;
    };
  }

  /* ── Dawn: sun with three orbits rises behind the walking family and grows until the screen is day ── */
  function Dawn(sec, cv) {
    var c = cv.getContext("2d"), dpr = Math.min(1.5, w.devicePixelRatio || 1), CW = 0, CH = 0, G = 4, sd = "#62aaa0", wh = "#f4fbfa";
    function size() { CW = cv.clientWidth; CH = cv.clientHeight; cv.width = Math.round(CW * dpr); cv.height = Math.round(CH * dpr); }
    size(); w.addEventListener("resize", size);
    var dots = []; for (var i = 0; i < 46; i++) dots.push([hash(i + 1), hash(i + 60), 0.3 + hash(i + 120) * 0.7]);
    var RG = [{ k: 1.75, sq: 0.34, a: -0.5, sp: 0.5 }, { k: 2.35, sq: 0.42, a: 0.45, sp: -0.36 }, { k: 3.05, sq: 0.3, a: 1.25, sp: 0.26 }];
    this.draw = function (p, t) {
      if (!CW) size();
      var e = clamp((p - 0.6) / 0.36); e = e * e * (3 - 2 * e);
      var R = CW * (0.12 + 0.1 * p) + CW * 2.6 * e * e, cx = CW * 0.5, cy = CH * (0.7 - 0.26 * clamp(p / 0.7));
      var cols = Math.ceil(CW / G), rows = Math.ceil(CH / G), wk = walk.d, EW = CW * 0.64, ES = EW / walk.w, EH = walk.h * ES;
      var ex0 = CW * 0.5 - EW * 0.5, ey0 = CH * 0.79 - EH; if (wk) walk.pose(t);
      var rs = RG.map(function (r) { var a = r.a + t * r.sp * 0.25; return { k: r.k, sq: r.sq, ca: Math.cos(a), sa: Math.sin(a) }; });
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, CW, CH); c.fillStyle = sd;
      for (var ci = 0; ci < cols; ci++) {
        var x = ci * G + G / 2, u = x / CW, hc = hash(ci + 11), ph = Math.floor(hc * 7);
        var far = CH * (0.735 - 0.045 * Math.sin(u * 3.1 + 0.6) - 0.022 * Math.sin(u * 7.3 + 1.9));
        var near = CH * (0.792 + 0.012 * Math.sin(u * 5 + 0.4));
        var ex = Math.floor((x - ex0) / ES), dx = x - cx;
        var sky = true; c.fillStyle = wh;
        for (var ri = 0; ri < rows; ri++) {
          var y = ri * G + G / 2, dy = y - cy, dd = Math.sqrt(dx * dx + dy * dy), L;
          if (dd < R) L = 1; else L = 0.62 * Math.exp(-(dd - R) / (R * 0.85 + 30));
          var L0 = L;
          if (e < 0.5) for (var k = 0; k < 3; k++) {
            var r = rs[k], rx = (dx * r.ca + dy * r.sa) / (R * r.k), ry = (-dx * r.sa + dy * r.ca) / (R * r.k * r.sq), q = Math.sqrt(rx * rx + ry * ry);
            if (q > 0.955 && q < 1.045) L = Math.max(L, 0.78);
          }
          if (sky && y > near) { sky = false; c.fillStyle = sd; }
          if (y > near) L = L * (0.25 + 0.75 * e) + 0.1 * (1 - e) + e * 0.75;
          else if (y > far) L = L * (0.55 + 0.45 * e) + 0.07 * (1 - e);
          if (wk && ex >= 0 && ex < walk.w) {
            var eyy = Math.floor((y - ey0) / ES);
            if (eyy >= 0 && eyy < walk.h) { var tn = wk[eyy * walk.w + ex]; if (tn > 0.06) { var ew = 1.2 + Math.min(1, tn * 1.15) * (G - 1.3); c.fillStyle = "#3a2f27"; c.fillRect(ci * G + (G - ew) / 2, ri * G, ew, G + 0.5); c.fillStyle = sky ? wh : sd; continue; var bk = clamp((L0 - 0.45) / 0.3); L = (1 - bk) * Math.max(L0 * 0.5, 0.25 + 0.75 * tn) + bk * (0.04 + 0.2 * (1 - tn)); } }
          }
          if (L > 0.9) L = 1; else L *= 0.9 + 0.1 * Math.sin(t * 0.9 + ci * 0.31);
          if (L < 0.045) continue;
          if (L < 0.16 && ((ri + ph) % 3) !== 0) continue;
          if (L < 0.36 && ((ri + ph) % 3) === 1) continue;
          var wd = L > 0.97 ? G + 0.6 : 0.7 + L * (G - 1.1);
          c.fillRect(ci * G + (G - wd) / 2, ri * G, wd, G + 0.5);
        }
      }
      // drifting motes
      for (var i = 0; i < dots.length; i++) {
        var dt = dots[i], yy = ((dt[1] - t * 0.012 * dt[2]) % 1 + 1) % 1, xx = dt[0] + 0.02 * Math.sin(t * 0.5 + i);
        c.fillStyle = e > 0.6 ? "#2a2723" : "#6d5d50"; c.fillRect(Math.round(xx * CW / G) * G, Math.round(yy * CH * 0.7 / G) * G, G - 1, G - 1);
      }
      sec.classList.toggle("on", p > 0.04); sec.classList.toggle("day", e > 0.25);
    };
  }
  var dawnSec = d.getElementById("dawn"), dawnC = d.getElementById("dawnc"), dawn = dawnSec && dawnC && new Dawn(dawnSec, dawnC);

  var wvs = [].slice.call(d.querySelectorAll(".jag.wv"));
  /* ── Line building from the drawing dimensions (plate, wing, core, lift; B2 + 10 floors) ── */
  function Wire(cv, lab) {
    var c = cv.getContext("2d"), dpr = Math.min(2, w.devicePixelRatio || 1), CW = 0, CH = 0;
    var PLATE = [0, 0, 12.2, 10.4], WING = [12.2, 0, 26.2, 13], CORE = [3.6, 10.4, 9.5, 14], EV = [2.7, 14, 5.6, 17.6], ET = [13.5, 0, 15.4, 4.5], EL = [19.1, -4.4, 26.5, 0];
    var H1 = 4.2, HF = 3.4, TOP = 10, CX = 9, CZ = 5.5;
    var fy = function (k) { return k <= 1 ? 0 : H1 + (k - 2) * HF; }, fh = function (k) { return k === 1 ? H1 : HF; }, ROOF = fy(TOP + 1);
    function loop(s, r, y) { var a = r[0], b = r[1], x = r[2], z = r[3]; s.push(a, y, b, x, y, b, x, y, b, x, y, z, x, y, z, a, y, z, a, y, z, a, y, b); }
    function posts(s, r, y0, y1) { [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]].forEach(function (p) { s.push(p[0], y0, p[1], p[0], y1, p[1]); }); }
    function mull(s, r, y0, y1, st) {
      var nx = Math.max(1, Math.round((r[2] - r[0]) / st)), nz = Math.max(1, Math.round((r[3] - r[1]) / st)), i, v;
      for (i = 1; i < nx; i++) { v = r[0] + (r[2] - r[0]) * i / nx; s.push(v, y0, r[1], v, y1, r[1], v, y0, r[3], v, y1, r[3]); }
      for (i = 1; i < nz; i++) { v = r[1] + (r[3] - r[1]) * i / nz; s.push(r[0], y0, v, r[0], y1, v, r[2], y0, v, r[2], y1, v); }
    }
    var floors = [];
    for (var k = 1; k <= TOP; k++) {
      var s = [], hh = fh(k), bl = [PLATE, CORE, EV];
      if (k <= 3) bl.push(WING); if (k === 2 || k === 3) bl.push(EL); if (k >= 4) bl.push(ET);
      bl.forEach(function (b) { loop(s, b, 0); posts(s, b, 0, hh); });
      mull(s, PLATE, 0.15, hh, 3.05); if (k <= 3) mull(s, WING, 0.15, hh, 3.3);
      loop(s, PLATE, Math.min(0.95, hh * 0.3));
      if (k === 4) { loop(s, WING, 1.1); posts(s, WING, 0, 1.1); }
      floors.push({ k: k, s: s });
    }
    var roof = []; loop(roof, PLATE, 0); loop(roof, PLATE, 1.1); posts(roof, PLATE, 0, 1.1); loop(roof, CORE, 0); loop(roof, CORE, 3.6); posts(roof, CORE, 0, 3.6); loop(roof, EV, 0); loop(roof, EV, 4.4); posts(roof, EV, 0, 4.4);
    var under = []; [-3.6, -7.2].forEach(function (y) { loop(under, [0, 0, 26.2, 13], y); }); posts(under, [0, 0, 26.2, 13], -7.2, 0);
    var grid = []; for (var i = -5; i <= 5; i++) { grid.push(i * 4 + CX, 0, -20 + CZ, i * 4 + CX, 0, 20 + CZ, -20 + CX, 0, i * 4 + CZ, 20 + CX, 0, i * 4 + CZ); }
    function size() { CW = cv.clientWidth; CH = cv.clientHeight; cv.width = Math.round(CW * dpr); cv.height = Math.round(CH * dpr); }
    size(); w.addEventListener("resize", size);
    var yaw = -0.62, drag = 0, vel = 0, down = false, lx = 0, sp = 0, lastT = 0;
    cv.addEventListener("pointerdown", function (e) { down = true; lx = e.clientX; });
    w.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - lx; lx = e.clientX; drag += dx * 0.008; vel = dx * 0.008; }, { passive: true });
    w.addEventListener("pointerup", function () { down = false; }); w.addEventListener("pointercancel", function () { down = false; });
    var sm = function (a, b, x) { var t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    this.draw = function (p, t) {
      if (!CW) size();
      var dt = Math.min(0.05, t - lastT || 0.016); lastT = t; sp += (p - sp) * Math.min(1, dt * 6);
      if (!down) { drag += vel; vel *= 0.92; } yaw += dt * 0.14;
      var build = sm(0, 0.62, sp) * 1.0001, ang = yaw + drag + sm(0.5, 1, sp) * 0.9, ca = Math.cos(ang), sa = Math.sin(ang), el = 0.3, ce = Math.cos(el), se = Math.sin(el);
      var S = Math.min(CW / 46, CH / 56), D = 150, bx = CW * 0.5, by = CH * 0.8;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, CW, CH); c.lineCap = "round";
      function path(seg, ys, y0) {
        c.beginPath();
        for (var i = 0; i < seg.length; i += 6) {
          for (var j = 0; j < 2; j++) {
            var x = seg[i + j * 3] - CX, y = seg[i + j * 3 + 1] * ys + y0, z = seg[i + j * 3 + 2] - CZ;
            var xr = x * ca - z * sa, zr = x * sa + z * ca, dp = zr * ce + y * se, f = D / (D - dp);
            var px = bx + xr * S * f, py = by - (y * ce - zr * se) * S * f;
            if (j) c.lineTo(px, py); else c.moveTo(px, py);
          }
        }
      }
      function stroke(col, wd, al) { c.strokeStyle = col; c.lineWidth = wd; c.globalAlpha = al; c.stroke(); }
      path(grid, 1, 0); stroke("#9a8b7d", 0.6, 0.8);
      path(under, 1, 0); stroke("#6a5a4d", 0.8, 0.55 * sm(0, 0.2, sp));
      var top = 0;
      floors.forEach(function (f) {
        var tk = clamp(0.35 + build * (TOP + 0.6) - (f.k - 1)); if (tk <= 0.001) return;
        var e = tk * tk * (3 - 2 * tk); if (tk > 0.5) top = f.k;
        path(f.s, e, fy(f.k) - (1 - e) * 1.2); stroke("#6a5a4d", 4, 0.08); stroke("#3a2f27", 1.2, 0.95);
      });
      var rt = clamp(0.35 + build * (TOP + 0.6) - TOP);
      if (rt > 0.001) { path(roof, rt, ROOF); stroke("#6a5a4d", 4, 0.08); stroke("#3a2f27", 1.2, 0.95); }
      c.globalAlpha = 1;
      if (lab && lab._v !== top) { lab._v = top; lab.textContent = Math.max(1, top); }
    };
  }
  var wireC = d.getElementById("wirec"), wire = wireC && new Wire(wireC, d.getElementById("wiref"));

  var bldT0 = -1, bldFig = d.getElementById("bldfig"), bldTags = bldFig ? bldFig.querySelectorAll(".tag") : [];
  var gold = "#8291b5", meltEl = null, bars2 = function () {};
  var c1 = d.getElementById("orb1"), c2 = d.getElementById("orb2"), c3 = d.getElementById("orb3");
  var orb1 = c1 && new Ele(c1, 200, walk), orb2 = c2 && new Ele(c2, 208, walk), orb3 = c3 && new Ele(c3, 290, front);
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
    setTimeout(function () { B.classList.add("s2"); H.classList.remove("lock"); }, 160);
    setTimeout(function () { B.classList.add("s3"); d.querySelectorAll(".typ[data-auto]").forEach(function (el) { typeAuto(el, 55); }); }, 950);
    setTimeout(function () { B.classList.add("s4"); if (load) load.style.display = "none"; frame(); }, 1500);
  }
  var pctEl = d.querySelector(".pct b");
  function loop(now) {
    var p = clamp((now - t0) / DUR), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, t = now / 1000;
    if (!done || !B.classList.contains("s4")) { if (orb1) orb1.draw(e, t, gold); if (pctEl) pctEl.textContent = Math.round(p * 100); }
    if (p >= 1 && !ready) { ready = true; if (load) load.classList.add("ready"); }
    if (meltEl && B.classList.contains("s2") && w.scrollY < w.innerHeight * 1.4) bars2(meltEl, 1, t);
    if (B.classList.contains("s2")) wvs.forEach(function (j) {
      var br2 = j.parentNode.getBoundingClientRect();
      if (br2.bottom > 0 && br2.top < w.innerHeight) { bars2(j, 1, t); j.parentNode.style.setProperty("--bp", ((br2.top + br2.height / 2) / w.innerHeight - 0.5).toFixed(3)); }
    });
    if (wire && B.classList.contains("s2")) {
      var wr = wireC.getBoundingClientRect(), wvh = w.innerHeight;
      if (wr.bottom > 0 && wr.top < wvh) wire.draw(clamp((wvh * 0.92 - wr.top) / (wvh * 0.85)), t);
    }
    if (bldFig && B.classList.contains("s2")) {
      var fr = bldFig.getBoundingClientRect(), fvh = w.innerHeight;
      if (fr.bottom > 0 && fr.top < fvh) {
        if (bldT0 < 0 && fr.top < fvh * 0.62) bldT0 = t;
        var rv = 0, sk = 0;
        if (bldT0 >= 0) {
          var lt = (t - bldT0) % 13.5, ez = function (x) { x = clamp(x); return x * x * (3 - 2 * x); };
          sk = (t - bldT0) < 1.8 ? ez(lt / 1.8) : 1;                       // the sketch is drawn first, once
          rv = lt < 1.8 ? 0 : lt < 6.3 ? ez((lt - 1.8) / 4.5) : lt < 11 ? 1 : 1 - ez((lt - 11) / 2.5);  // render up, hold, back to sketch
        }
        bldFig.style.setProperty("--rv", rv.toFixed(3)); bldFig.style.setProperty("--sk", sk.toFixed(3));
        bldFig.classList.toggle("done", rv > 0.995 || rv < 0.005);
        bldTags[2].classList.toggle("on", rv > 0.3); bldTags[1].classList.toggle("on", rv > 0.52); bldTags[0].classList.toggle("on", rv > 0.9);
      }
    }
    if (dawn && B.classList.contains("s2")) {
      var dr = dawnSec.getBoundingClientRect(), dvh = w.innerHeight;
      if (dr.bottom > 0 && dr.top < dvh) dawn.draw(clamp(-dr.top / (dr.height - dvh)), t);
    }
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
  var mapEl = d.getElementById("map");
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
    count();
    if (mapEl) {
      var mr = mapEl.getBoundingClientRect();
      if (mr.bottom > 0 && mr.top < vh) {
        if (mr.top < vh * 0.78) mapEl.classList.add("in");
        mapEl.style.setProperty("--mp", (((mr.top + mr.height / 2) / vh - 0.5) * -1).toFixed(3));
      }
    }
    if (rise) { var rr = rise.getBoundingClientRect(); bars(rise, clamp((vh - rr.top) / (vh * 0.75)) * 1.35); }
    quotes.forEach(function (quote) {
      var q = quote.getBoundingClientRect();
      if (q.bottom < -200 || q.top > vh + 200) return;
      var k = clamp((vh * 0.88 - q.top) / Math.max(vh * 0.32, q.height + vh * 0.12)), cs = quote._cs || (quote._cs = quote.querySelectorAll(".c")), n = Math.round(cs.length * k);
      if (quote._n === n) return; quote._n = n;
      for (var i = 0; i < cs.length; i++) cs[i].classList.toggle("on", i < n);
    });
  }
  /* ── count-up numbers ── */
  var cnts = [].slice.call(d.querySelectorAll("[data-cnt]"));
  cnts.forEach(function (el) { el._to = parseInt(el.dataset.cnt, 10); });
  function count() {
    var vh = w.innerHeight;
    cnts.forEach(function (el) {
      if (el._go) return; var r = el.getBoundingClientRect(); if (r.top > vh * 0.9 || r.bottom < 0) return;
      el._go = true; var t0 = performance.now();
      (function step(now) { var k = clamp((now - t0) / 1300); k = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(el._to * k); if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; frame(); }); }
  w.addEventListener("scroll", on, { passive: true });
  w.addEventListener("resize", on);
  var reel = d.querySelector(".reel"); if (reel) reel.addEventListener("scroll", on, { passive: true });
})();
