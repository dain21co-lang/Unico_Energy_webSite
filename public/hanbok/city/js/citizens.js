// residents/life.js
import * as T3 from "../vendor/three.module.min.js";

// residents/actors.js
import * as T2 from "../vendor/three.module.min.js";

// residents/heads.js
var portraits = /* @__PURE__ */ new WeakMap();
function makeHead(T4, kind = "lady") {
  let cache2 = portraits.get(T4);
  if (!cache2) portraits.set(T4, cache2 = /* @__PURE__ */ new Map());
  function instance(source) {
    const out = source.clone(), lid = out.getObjectByName("Eyelids");
    const blinkTimes = [0, 3.71, 4.03];
    const phase = (source.userData.copies++ * 1.79 + (kind === "guard" ? 0.55 : kind === "drummer" ? 1.43 : kind === "lady" ? 2.76 : 3.18)) % 4.4;
    out.userData.blink = (t) => {
      const q = (t + phase) % 8.86;
      let v = 0;
      for (const start of blinkTimes) {
        const x = q - start;
        if (x >= 0 && x < 0.195) {
          v = x < 0.07 ? x / 0.07 : 1 - (x - 0.07) / 0.125;
          v = v * v * (3 - 2 * v);
          break;
        }
      }
      lid.morphTargetInfluences[0] = v;
    };
    return out;
  }
  if (cache2.has(kind)) return instance(cache2.get(kind));
  const scholar = kind === "scholar", guard = kind === "guard";
  const male = scholar || guard, drum = kind === "drummer";
  const head = new T4.Group();
  head.name = "Portrait \u2022 " + kind;
  const { sin: sin7, cos: cos7, PI: PI6, max: max5, min: min5, sqrt: sqrt3, exp, abs: abs5 } = Math, tau3 = 2 * PI6;
  const blend = (a, b, t) => a + (b - a) * t;
  const colors = /* @__PURE__ */ new Map();
  function hue(c) {
    if (typeof c !== "number") return c;
    if (!colors.has(c)) colors.set(c, new T4.Color(c));
    return colors.get(c);
  }
  const tint = (a, b, t) => hue(a).clone().lerp(hue(b), t);
  const skin2 = scholar ? 15051912 : guard ? 14327931 : drum ? 16433822 : 16764844;
  const hair = male ? 2498855 : 2826794, silk3 = 3813432, lacquer = 1382953;
  const gold4 = 16301653, coral = 15287365, jade2 = 5166530, ink3 = 2693409;
  const sides = [-1, 1];
  const fall = (x, w) => exp(-(x * x) / (w * w));
  const eyeY = guard ? 106 : drum ? 103 : 104;
  const half = male ? 15.6 : 15.3;
  const slope = guard ? 1.55 : scholar ? 0.85 : drum ? 1.95 : 1.65;
  const eyeCenter = (u, s) => eyeY + slope * u + (drum ? 0.55 : 0.24) * s;
  const portraitUV = (x, y) => [(125 + 1.39 * x) / 512, 1 - (345 - 1.4 * y) / 512];
  const browY = (u, s) => (male ? 120 : 121) + s * (drum ? 1.1 : 0.65) + 5.1 * sin7(PI6 * u * 0.98) + (guard ? 4.1 : scholar ? -1.7 : 0) * u - 1.65 * u ** 4;
  function paint() {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, 512, 512);
    let seed = 901 + (guard ? 365 : drum ? 88 : male ? 141 : 0);
    const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    function glow(x, y, w, h, color, a = 1) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(w, h);
      ctx.globalAlpha = a;
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      grad.addColorStop(0, color);
      grad.addColorStop(1, color + "00");
      ctx.fillStyle = grad;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    function stroke(x, y, cx, cy, tx, ty, w, c) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(cx, cy, tx, ty);
      ctx.lineWidth = w;
      ctx.strokeStyle = c;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(125, 345);
    ctx.scale(1.39, -1.4);
    ctx.lineCap = "round";
    glow(0, 153, 73, 27, "#743736", male ? 0.15 : 0.09);
    glow(0, 31, 17, 6, "#6b3230", 0.19);
    glow(0, 69, 18, 6, "#a33c29", 0.25);
    for (const side of sides) {
      ctx.save();
      ctx.scale(side, 1);
      glow(45, 84, 26, 17, "#ea525e", male ? 0.17 : 0.24);
      glow(68, 72, 19, 62, "#653839", 0.19);
      glow(33, 110, 26, 15, "#8c4445", male ? 0.29 : 0.22);
      glow(29, 96, 21, 6, "#703131", scholar ? 0.24 : 0.15);
      glow(21, 45, 6, 5, "#94452f", 0.28);
      glow(10, 85, 6, 20, "#b77562", 0.2);
      glow(12, 67, 6, 4, "#af6242", 0.21);
      if (male) glow(34, 24, 34, 22, "#625356", 0.14);
      stroke(15, 66, 21, 61, 25, 49, 0.94, male ? "#99372b24" : "#99372b14");
      stroke(20, 97, 29, 93, 39, 97, 0.69, "#93312035");
      stroke(14, 109, 29, 117, 47, 109, 0.67, "#78311951");
      for (let i = 0; i < 70; i++) {
        const u = i / 70, x = 14 + 38 * u, y = browY(u, side);
        const thick = (male ? 3.48 : 2.63) * (0.4 + 0.6 * sin7(PI6 * (0.12 + 0.88 * u)));
        const base = y - thick * (0.5 + rand() * 0.5), lift = y + thick * (0.5 + rand() * 0.65);
        stroke(x, base, x + 2, lift, x + 1.6 + 4 * u, lift - 4 * u * u, 0.54 + rand() * 0.54, "#301f209c");
      }
      for (let i = 0; i < 92; i++) {
        const x = 12 + 48 * rand(), y = 75 + rand() * 20;
        glow(x, y, 0.35 + rand(), 0.3 + rand(), "#994830", 0.04 + rand() * 0.17);
      }
      for (let k = 0; k < 32; k++) {
        const x = 57 + rand() * 12, y = 159 + rand() * 13;
        stroke(x, y, 71, 143, 74 + rand() * 3.5, 110 + rand() * 20, 0.38 + rand() * 0.53, "#2b21245a");
      }
      ctx.restore();
    }
    if (!male) glow(drum ? 41 : -42, drum ? 88 : 73, 1.3, 1.45, "#4b2524", 0.78);
    ctx.restore();
    for (const side of sides) {
      ctx.save();
      ctx.translate(380, side < 0 ? 335 : 438);
      ctx.scale(6.15, -6.15);
      ctx.fillStyle = "#eeded0";
      ctx.fillRect(-18, -7.7, 36, 15.4);
      glow(0, -2, 15, 8, "#fffdfa");
      glow(-14, 0, 6, 9, "#bb7775", 0.6);
      glow(15, 0, 6, 8, "#be8880", 0.5);
      ctx.translate(-0.5 + side * (drum ? 0.53 : -0.23), 0.9);
      const grad = ctx.createRadialGradient(0, 0, 1.5, 0, 0, 6);
      for (const [t, c] of [[0, "#180e11"], [0.39, "#4e301e"], [0.8, "#714432"], [1, "#251513"]])
        grad.addColorStop(t, c);
      const disk = (x, y, r, c) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, tau3);
        ctx.fill();
      };
      disk(0, 0, 6.1, grad);
      for (let i = 0; i < 60; i++) {
        const a = i * tau3 / 60;
        stroke(2.7 * cos7(a), 2.7 * sin7(a), 4 * cos7(a), 4 * sin7(a), 5.5 * cos7(a), 5.5 * sin7(a), rand() * 0.23, "#f6be7288");
      }
      disk(0, 0.29, 3.42, "#180f14");
      glow(0, 3, 9, 4, "#170d13", 0.66);
      disk(-side * 2.43, 1.44, 1, "#fff5e3");
      disk(side * 1.54, -1.56, 0.44, "#fbe4cb");
      ctx.restore();
    }
    ctx.fillStyle = "#9e9693";
    ctx.fillRect(252, 4, 256, 260);
    for (let i = 0; i < 600; i++) {
      const y = 9 + rand() * 238;
      stroke(258, y, 380, y - 33, 504, y + 8, 0.2 + rand() * 1.15, rand() < 0.36 ? "#ffefeb80" : "#352f3270");
    }
    const texture = new T4.CanvasTexture(canvas);
    texture.colorSpace = T4.SRGBColorSpace;
    return texture;
  }
  const atlas = paint();
  let pos = [], col2 = [], idx = [], uv = [];
  function patch(n, m, fn, wrap = false, reverse = false) {
    const stride = n + (wrap ? 0 : 1), offset = pos.length / 3;
    for (let j = 0; j <= m; ++j) {
      for (let i = 0; i < stride; ++i) {
        const [x, y, z, c, u = 0, v = 0] = fn(i / n, j / m);
        pos.push(x * 1e-3, y * 1e-3, z * 1e-3);
        const rgb = hue(c);
        col2.push(rgb.r, rgb.g, rgb.b);
        uv.push(u, v);
        if (j < m && i < n) {
          const a = offset + j * stride + i, b = offset + j * stride + (i + 1) % stride;
          const d = a + stride, e = b + stride;
          if (reverse) idx.push(a, d, b, b, d, e);
          else idx.push(a, b, d, b, e, d);
        }
      }
    }
  }
  function bake(name, params, weave = false, target = null) {
    const g = new T4.BufferGeometry();
    g.setAttribute("position", new T4.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new T4.Float32BufferAttribute(col2, 3));
    if (weave || params.map) g.setAttribute("uv", new T4.Float32BufferAttribute(uv, 2));
    if (target) g.morphAttributes.position = [new T4.Float32BufferAttribute(target, 3)];
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mat2 = new T4.MeshPhongMaterial({
      vertexColors: true,
      specular: 1447200,
      shininess: 23,
      ...params
    });
    const mesh = new T4.Mesh(g, mat2);
    mesh.name = name;
    head.add(mesh);
    pos = [];
    col2 = [];
    idx = [];
    uv = [];
  }
  function oval2(x, y, z, a, b, d, c, n = 8, m = 5, tilt = 0) {
    patch(n, m, (u, v) => {
      const lat = PI6 * (v - 0.5), X = a * sin7(tau3 * u) * cos7(lat), Y = b * sin7(lat);
      return [
        x + X * cos7(tilt) - Y * sin7(tilt),
        y + X * sin7(tilt) + Y * cos7(tilt),
        z + d * cos7(tau3 * u) * cos7(lat),
        c
      ];
    }, true);
  }
  function thread(points, r, c, n = 10, sides2 = 5) {
    const path = new T4.CatmullRomCurve3(points.map((p) => new T4.Vector3(...p)));
    const frame = path.computeFrenetFrames(n, false);
    const along = path.getSpacedPoints(n);
    patch(sides2, n, (u, v) => {
      const k = Math.round(v * n), radius = typeof r === "function" ? r(v) : r;
      const p = along[k].clone().addScaledVector(frame.normals[k], cos7(tau3 * u) * radius).addScaledVector(frame.binormals[k], sin7(tau3 * u) * radius);
      return [p.x, p.y, p.z, c];
    }, true);
  }
  function band(y0, y1, r0, r1, c, z = 0) {
    patch(36, 1, (u, v) => {
      const r = blend(r0, r1, v);
      return [r * sin7(tau3 * u), blend(y0, y1, v), z + r * cos7(tau3 * u), c];
    }, true);
  }
  const rows = [
    [0, 4, 51, 43],
    [3, 17, 68, 24],
    [11, 34, 81, 0],
    [23, 49, 84, -26],
    [40, 61, 85, -57],
    [60, 68, 86, -79],
    [78, 73, 86, -91],
    [94, 76, 86, -98],
    [113, 77, 88, -102],
    [135, 78, 90, -103],
    [157, 76, 86, -99],
    [177, 72, 79, -91],
    [196, 63, 65, -80],
    [211, 50, 49, -64],
    [224, 33, 28, -43],
    [230, 17, 11, -24],
    [232, 1, -5, -7]
  ];
  function section2(y) {
    let i = 1;
    while (i < rows.length - 1 && rows[i][0] < y) ++i;
    const a = rows[i - 1], b = rows[i], f = (y - a[0]) / (b[0] - a[0]);
    const width = blend(a[1], b[1], f) * (male ? 1.025 : drum ? 1 : 0.975) * (guard && y < 65 ? 1 + 0.075 * sin7(PI6 * y / 65) : 1);
    return [width, blend(a[2], b[2], f), blend(a[3], b[3], f)];
  }
  function sculpt(x, y) {
    const X = abs5(x);
    return (male ? 13.6 : 10.7) * fall(x, 10.5) * fall(y - 76, 9.3) + (male ? 10.2 : 8.9) * fall(x, 8.7) * fall(y - 92, 24) + 4.6 * fall(x, 8) * fall(y - 70, 5.8) + 6.2 * fall(X - 10.8, 5.1) * fall(y - 70, 5.2) + (drum ? 6.4 : 4.4) * fall(X - 42, 21) * fall(y - 83, 15) - 3.6 * fall(X - 31, 17) * fall(y - 105, 11) + (male ? 3.4 : 1.9) * fall(X - 29, 21) * fall(y - 121, 8) + 2.6 * fall(x, 21) * fall(y - 46, 12) + 1.3 * fall(X - 4.7, 2.3) * fall(y - 56, 8) - 1.4 * fall(x, 16) * fall(y - 31, 5) + 1.6 * fall(x, 19) * fall(y - 19, 9) - (male ? 2.8 : 1.5) * fall(X - 42, 14) * fall(y - 59, 16);
  }
  function face2(x, y) {
    const [w, f, b] = section2(y);
    const t = sqrt3(max5(0, 1 - (x / w) ** 2));
    return (f + b) / 2 + (f - b) / 2 * t + 18 * t * t * (1 - t * t) + sculpt(x, y);
  }
  const heights = [0, 3, 10, 18, 24, 31, 38, 45, 52, 60, 65, 69, 72, 76, 81, 88, 95, 100, 105, 110, 116, 122, 134, 151, 174, 196, 215, 229, 232];
  patch(44, heights.length - 1, (u, v) => {
    const y = heights[Math.round(v * (heights.length - 1))], a = tau3 * (u - 0.5);
    const t = a - 0.63 * sin7(a), k = cos7(t), [w, f, b] = section2(y), x = w * sin7(t);
    const z = k > 0 ? face2(x, y) : (f + b) / 2 + (f - b) * k / 2;
    const blush = max5(0, k) * fall(abs5(x) - 46, 18) * fall(y - 82, 14) * (male ? 0.09 : 0.19);
    const c = tint(skin2, 15035746, blush).lerp(hue(11624014), 0.22 * fall(y, 16)).lerp(hue(10507074), 0.12 * fall(y - 67, 4) * fall(x, 14)).lerp(hue(10185832), 0.1 * fall(y - 104, 10) * fall(abs5(x) - 30, 20));
    return [x, y, z, c, ...k >= 0 ? portraitUV(x, y) : [0, 0]];
  }, true);
  function eye(u, v, side) {
    const x = side * (31.7 + half * u), k = max5(0, 1 - u * u) ** 0.74;
    const rise = k * blend(
      drum ? -3.35 : male ? -3.44 : -4,
      scholar ? 4.55 : guard ? 4.9 : drum ? 5.05 : 5.65,
      v
    );
    const y = eyeCenter(u, side) + rise;
    const z = face2(x, y) + 1.1 + k * (1.8 + 0.8 * sin7(PI6 * v));
    return [x, y, z];
  }
  for (const side of sides) {
    const depth = [1, 3.1, 8.5, 6, 12.2, 11, 3, -5, -10];
    const width = [0, 0.23, 0.36, 0.49, 0.7, 0.89, 1, 0.83, 0.06];
    patch(13, 8, (u, v) => {
      const a = u * tau3, i = Math.round(v * 8), w = width[i];
      const y = 91 + 26 * w * cos7(a), dx = 13 * w * sin7(a) * (1 + 0.2 * cos7(a)) + (y - 90) * 0.1;
      const c = tint(skin2, 11030853, [0.65, 0.54, 0.22, 0.46, 0.11, 0.07, 0.18, 0.18, 0.45][i]);
      return [side * (74.5 + 0.88 * dx + 0.46 * depth[i]), y, 0.89 * depth[i] - 0.48 * dx - 3, c];
    }, true, side < 0);
    if (!male) {
      oval2(side * 77, 70, 6, 4, 4, 4, gold4, 6, 4);
      oval2(side * 77, 63, 6, 4.4, 6.6, 4.4, drum ? coral : jade2, 6, 4);
    }
    patch(16, 4, (u, v) => {
      const p = 2 * u - 1, [x, y, z] = eye(p, v, side);
      const Y = y - eyeCenter(p, side);
      return [
        x,
        y,
        z,
        atlas ? 16777215 : abs5(p) < 0.4 ? ink3 : 15589588,
        (380 + 6.15 * p * half) / 512,
        1 - ((side < 0 ? 335 : 438) - 6.15 * Y) / 512
      ];
    }, false, side < 0);
    patch(13, 2, (u, v) => {
      const [x, y, z] = eye(2 * u - 1, 0, side), strength = sin7(PI6 * u);
      const Y = y - 3.8 * strength * v;
      return [
        x,
        Y,
        blend(z + 0.56, face2(x, Y) + 0.45, v) + 0.65 * sin7(PI6 * v),
        tint(skin2, 9652546, (1 - v) * strength * 0.62),
        ...portraitUV(x, Y)
      ];
    }, false, side > 0);
    if (!atlas) {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const x = side * (14 + 41 * i / 5), y = browY(i / 5, side);
        return [x, y, face2(x, y) + 1];
      });
      thread(pts, (t) => (male ? 3 : 2.45) * (0.21 + 0.79 * sin7(PI6 * (0.2 + 0.8 * t))), hair);
    }
    const nose = side * 8.86;
    oval2(nose, 67.75, face2(nose, 67.75) + 0.5, 3.14, 1.25, 1.15, 8273972, 8, 4, side * 0.24);
  }
  const lipWidth = guard ? 22.6 : drum ? 23.3 : 21.6;
  const lipY = (u) => 43 + (guard ? 1.2 : drum ? 6.3 : scholar ? 3 : 4.2) * u * u + (drum ? 0.98 : -0.46) * u + (male ? 0.51 : 0.93) * fall(abs5(u) - 0.32, 0.23);
  const lipTone = male ? 11231316 : drum ? 14047320 : 13132126;
  for (const side of sides) {
    patch(18, 5, (u, v) => {
      const t = 2 * u - 1, x = t * lipWidth, k = (1 - t * t) ** 0.9;
      const height = (male ? 0.78 : 1) * (side < 0 ? 6.25 : 4.35 + 1.2 * fall(abs5(t) - 0.27, 0.21));
      const y = lipY(t) + side * k * height * v;
      const z = face2(x, y) + 0.65 + k * (3.15 * (1 - v) + (side < 0 ? 2.18 : 1.42) * sin7(PI6 * v));
      const c = tint(
        lipTone,
        side < 0 ? 16758428 : 10371384,
        (side < 0 ? 0.24 : 0.31) * sin7(PI6 * v)
      ).lerp(hue(7286829), 0.72 * fall(v, 0.13)).lerp(hue(skin2), 0.42 * v ** 4);
      return [x, y, z, c];
    }, false, side < 0);
  }
  if (scholar) {
    for (const s of sides) {
      patch(11, 3, (t, v) => {
        const x = s * (1.4 + 28 * t), y = 59 - 13 * t * t + (v - 0.5) * 8 * (1 - t * t);
        return [x, y, face2(x, y) + 1 + 2 * sin7(PI6 * v), tint(hair, 5652799, 0.3 + 0.25 * sin7(t * 19))];
      }, false, s < 0);
    }
    patch(14, 7, (u, v) => {
      const w = 14 * (0.052 + sin7(PI6 * (0.14 + 0.86 * v)) ** 0.73);
      const x = w * sin7(tau3 * u), y = 26 - 46 * v + 1.8 * cos7(3 * tau3 * u);
      const z = blend(84, 66, v) + 0.78 * w * cos7(tau3 * u);
      return [x, y, z, tint(hair, 6641750, 0.26 + 0.25 * cos7(5 * tau3 * u))];
    }, true, true);
  }
  function scalp(a, v, extra = 0) {
    const k = cos7(a), line = 117 + 58 * k - 7 * fall(sin7(a), 0.17) * max5(0, k) - 15 * fall(k, 0.27) + 1.55 * sin7(4 * a) + 2.34 * sin7(9 * a);
    const y = line + (232 - line) * sin7(v * PI6 / 2), [w, f, b] = section2(y);
    const puff = (male ? 4 : 7) + extra + 1.24 * sin7(14 * a + v * 2) * sin7(PI6 * v), r = puff * cos7(v * PI6 / 2);
    return [(w + r) * sin7(a), y + puff * sin7(v * PI6 / 2), (f + b) / 2 + ((f - b) / 2 + r) * k + max5(0, k) * 17 * k * (1 - k * k)];
  }
  function hairTex(t, v) {
    return [(260 + 240 * t) / 512, 1 - (12 + 228 * v) / 512];
  }
  patch(36, 8, (u, v) => [
    ...scalp(tau3 * (u - 0.5), v),
    tint(hair, 4405571, 0.46 + 0.42 * sin7(PI6 * v)),
    ...hairTex(abs5(u - 0.5) * 2, v)
  ], true);
  patch(36, 1, (u, v) => [...scalp(tau3 * (u - 0.5), 0, -10 * (1 - v)), hair], true, true);
  for (const side of sides) {
    for (let i = 0; i < (male ? 2 : 5); i++) {
      const w = i < 2 ? 0.011 : 0.017;
      patch(16, 1, (u, v) => {
        const a = side * (0.024 + u * (i < 2 ? 1.42 : 2.87));
        const base = i < 2 ? -0.014 * i : 0.025 + (i - 2) * 0.132;
        const level = base + 0.038 * sin7(u * PI6 * 2) + w * v * sin7(PI6 * u);
        const [x, y, z] = scalp(a, level, 1.21);
        return [x, y, z, i === 3 ? 5324872 : i === 1 ? hair : silk3];
      }, false, side < 0);
    }
    thread([
      [side * 69, 148, 46],
      [side * 75.5, 135, 34],
      [side * 79, 116, 21],
      [side * 77, 99, 18]
    ], (t) => 3.2 * (1 - t) + 0.15, hair, 8, 4);
  }
  if (!male) {
    const y = drum ? 215 : 86, z = drum ? -68 : -104;
    oval2(0, y, z, 50, 41, 43, hair, 11, 6);
    patch(48, 6, (u, v) => {
      const a = tau3 * u, b = tau3 * v, w = 16 + 3.5 * sin7(11 * a + 2 * b);
      return [
        (40 + cos7(b) * w) * sin7(a),
        y + (32 + cos7(b) * w) * cos7(a),
        z - 15 + sin7(b) * w * 1.32,
        tint(hair, 5325897, 0.55 + 0.33 * cos7(11 * a + 2 * b)),
        ...hairTex(u, v)
      ];
    }, true);
    thread([[-77, y - 9, z], [0, y, z], [74, y + 9, z]], 3.2, gold4, 4, 7);
    oval2(-78, y - 9, z, 7, 7, 7, jade2);
    const x = drum ? 62 : 68, cy = y + 10, cz = z + 2;
    if (drum) {
      for (const s of sides) {
        const p = [[26, y, z - 28], [20 + 17 * s, y + 14, z - 52], [14 + 41 * s, y + 6, z - 57], [26, y, z - 42]];
        thread(p, 7, coral, 8, 4);
        thread([
          [26, y, z - 34],
          [25 + 16 * s, 183, z - 58],
          [25 + 20 * s, 148, z - 61],
          [31 + 22 * s, 107 + 18 * s, z - 54]
        ], (t) => 5 + 3 * t, s === 1 ? 12004159 : coral, 8, 4);
      }
    }
    for (let i = 0; i < 5; i++) {
      const a = i * tau3 / 5, r = drum ? 13 : 8;
      oval2(x + r * cos7(a), cy + r * sin7(a), cz, r * 0.79, r * 0.85, r * 0.7, drum ? coral : jade2, 7, 4, a);
    }
    oval2(x, cy, cz, drum ? 9 : 6, drum ? 9 : 6, drum ? 11 : 8, gold4);
  } else {
    patch(32, 1, (u, v) => [85 * sin7(tau3 * u), 155 + 30 * v, 96 * cos7(tau3 * u) - 6, lacquer], true);
    if (scholar) {
      oval2(0, 232, -10, 27, 27, 29, hair, 12, 7);
      band(182, 188, 196, 196, lacquer, -6);
      band(175, 191, 94, 92, lacquer, -6);
      band(303, 309, 76, 76, lacquer, -6);
      for (const s of sides) {
        const points = [
          [s * 110, 184, 35],
          [s * 94, 112, 41],
          [s * 84, 45, 53],
          [s * 64, 1, 55],
          [s * 28, -32, 56],
          [0, -38, 56]
        ];
        thread(points, 1.8, lacquer, 16);
        const beads = new T4.CatmullRomCurve3(points.map((p) => new T4.Vector3(...p)));
        for (let i = 0; i < 11; i++) {
          const p = beads.getPointAt(0.25 + i * 0.054);
          oval2(p.x, p.y, p.z, 4.4, 5.1, 4.4, i === 4 || i === 8 ? gold4 : i === 6 ? jade2 : silk3, 6, 4);
        }
      }
    } else {
      patch(36, 4, (u, v) => {
        const r = blend(168, 98, v);
        return [r * sin7(tau3 * u), 163 + 26 * v * v, r * cos7(tau3 * u) - 6, lacquer];
      }, true, true);
      band(160, 165, 168, 168, 11940657, -6);
      band(187, 273, 99, 31, lacquer, -6);
      band(186, 203, 100, 88, 11609386, -6);
      band(202, 206, 89, 86, gold4, -6);
      band(269, 278, 35, 25, gold4, -6);
      oval2(0, 278, -6, 16, 18, 16, coral, 10, 7);
      oval2(0, 194, 90, 13, 13, 7, gold4);
      oval2(0, 194, 95, 8, 8, 5, jade2);
      band(277, 278, 26, 0, gold4, -6);
      for (let i = 0; i < 20; i++) {
        const a = tau3 * i / 20;
        const p = [[10, 282], [34, 272], [58, 247], [82, 213 + 6 * cos7(3 * a)]].map(([r, y]) => [r * sin7(a), y, r * cos7(a) - 6]);
        thread(p, (v) => 6 * (1 - v * 0.56), i % 2 ? coral : 12922423, 6, 5);
      }
      for (const s of sides) {
        thread([[s * 88, 171, 36], [s * 85, 98, 34], [s * 69, 43, 41], [s * 42, 0, 42], [0, -21, 45]], 3.2, 9381938, 14);
        oval2(s * 84, 97, 34, 6, 9, 6, gold4);
      }
    }
  }
  bake(kind + " \xB7 portrait", { side: T4.DoubleSide, map: atlas, specular: 1644055 });
  const closed = [];
  for (const side of sides) {
    patch(16, 4, (u, v) => {
      const k = sin7(u * PI6) ** 0.72, a = 2 * u - 1;
      const [x, y, z] = eye(a, 1, side);
      const [, ey, ez] = eye(a, 0, side);
      const Y = y + (v - 0.25) * 7.8 * k, Z = blend(z + 1, face2(x, Y) + 0.3, v) + 0.85 * sin7(PI6 * v);
      const endY = blend(ey - 1.45 * k, Y, v ** 1.45);
      const endZ = blend(ez + 0.64, Z, v) + 1.65 * sin7(v * PI6) * k;
      closed.push(x * 1e-3, endY * 1e-3, endZ * 1e-3);
      const lash = v === 0 ? ink3 : v < 0.32 ? 6305068 : v > 0.74 ? skin2 : tint(skin2, 11428951, 0.13);
      return [x, Y, Z, lash, ...portraitUV(x, Y)];
    }, false, side < 0);
  }
  bake("Eyelids", { side: T4.DoubleSide, map: atlas, specular: 1052174 }, false, closed);
  if (scholar) {
    const texels = new Uint8Array(4 * 4 * 4);
    for (let i = 0; i < 16; i++) texels.set([255, i % 4 === 0 || i < 4 ? 255 : 100, 255, 255], i * 4);
    const gauze = new T4.DataTexture(texels, 4, 4, T4.RGBAFormat);
    gauze.wrapS = gauze.wrapT = T4.RepeatWrapping;
    gauze.magFilter = T4.LinearFilter;
    gauze.minFilter = T4.LinearMipmapLinearFilter;
    gauze.generateMipmaps = true;
    gauze.needsUpdate = true;
    patch(48, 4, (u, v) => {
      const r = blend(92, 196, v);
      return [r * sin7(tau3 * u), 185 - 4 * sin7(PI6 * v), r * cos7(tau3 * u) - 6, lacquer, u * 246, v * 38];
    }, false, true);
    patch(36, 1, (u, v) => {
      const r = blend(92, 76, v);
      return [r * sin7(tau3 * u), 188 + 118 * v, r * cos7(tau3 * u) - 6, lacquer, u * 162, v * 46];
    });
    patch(36, 1, (u, v) => [v * 76 * sin7(tau3 * u), 306, v * 76 * cos7(tau3 * u) - 6, lacquer, u * 128, v * 31], false, true);
    bake("Gat \xB7 woven horsehair", {
      side: T4.DoubleSide,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
      alphaMap: gauze,
      forceSinglePass: true
    }, true);
  }
  head.userData.copies = 0;
  cache2.set(kind, head);
  return instance(head);
}

// residents/props.js
var TAU = Math.PI * 2;
var { sin, cos } = Math;
var plum = "#7d1029";
var scarlet = "#e90727";
var gold = "#edac4d";
var pale = "#ffe29a";
var ink = "#301323";
function surface(T4, parent, name) {
  const p = [], c = [], uv = [], tri = [], cols = /* @__PURE__ */ new Map();
  function vertex(x, y, z, color, u = 0, v = 0) {
    if (typeof color === "string") {
      if (!cols.has(color)) cols.set(color, new T4.Color(color));
      color = cols.get(color);
    }
    p.push(x, y, z);
    c.push(color.r, color.g, color.b);
    uv.push(u, v);
    return p.length / 3 - 1;
  }
  function grid(nx, ny, at, wrap = false) {
    const base = p.length / 3, width = nx + (wrap ? 0 : 1);
    for (let j = 0; j <= ny; j++) for (let i = 0; i < width; i++) vertex(...at(i, j, i / nx, j / ny));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = base + j * width + i, b = base + j * width + (i + 1) % width;
      tri.push(a, b, a + width, b, b + width, a + width);
    }
  }
  function lathe(profile, steps = 16, axis = "y", start = 0) {
    grid(steps, profile.length - 1, (i, j, t) => {
      const [h, r, color] = profile[j], a = t * TAU + start, x = r * sin(a), z = r * cos(a);
      return axis === "x" ? [h, -x, z, color] : [x, h, z, color];
    }, true);
  }
  function rod2(a, b, ra, color, rb = ra, n = 5) {
    const d = new T4.Vector3().fromArray(b).sub(new T4.Vector3().fromArray(a)).normalize();
    const x = new T4.Vector3(Math.abs(d.z) > 0.9 ? 1 : 0, 0, Math.abs(d.z) > 0.9 ? 0 : 1).cross(d).normalize();
    const z = x.clone().cross(d);
    grid(n, 1, (i, j, t) => {
      const A = j ? b : a, r = j ? rb : ra, u = r * sin(t * TAU), v = r * cos(t * TAU);
      return [A[0] + x.x * u + z.x * v, A[1] + x.y * u + z.y * v, A[2] + x.z * u + z.z * v, color];
    }, true);
  }
  function bead(x, y, z, r, color, height = r, n = 8) {
    grid(n, 4, (i, j, t, u) => {
      const s = r * sin(u * Math.PI);
      return [x + s * sin(TAU * t), y - height * cos(Math.PI * u), z + s * cos(TAU * t), color];
    }, true);
  }
  function done(options = {}, basic = false) {
    const geo = new T4.BufferGeometry();
    geo.setAttribute("position", new T4.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new T4.Float32BufferAttribute(c, 3));
    if (options.map) geo.setAttribute("uv", new T4.Float32BufferAttribute(uv, 2));
    geo.setIndex(tri);
    geo.computeVertexNormals();
    const mat2 = basic ? new T4.MeshBasicMaterial({ vertexColors: true, side: T4.DoubleSide, ...options }) : new T4.MeshPhongMaterial({ vertexColors: true, side: T4.DoubleSide, specular: 3678744, shininess: 32, ...options });
    const mesh = new T4.Mesh(geo, mat2);
    mesh.name = name;
    parent.add(mesh);
  }
  return { grid, lathe, rod: rod2, bead, done };
}
function painting(T4, width, height, paint) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext("2d"));
  const map = new T4.CanvasTexture(canvas);
  map.colorSpace = T4.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function prop(name, build) {
  const cache2 = /* @__PURE__ */ new WeakMap();
  return (T4) => {
    if (!cache2.has(T4)) {
      const root = new T4.Group();
      root.name = name;
      build(T4, root);
      cache2.set(T4, root);
    }
    return cache2.get(T4).clone();
  };
}
var makeJanggu = prop("Janggu", (T4, g) => {
  const b = surface(T4, g, "Lacquer, skin and tension ropes");
  b.lathe([
    [-0.221, 0.149, "#4f121a"],
    [-0.208, 0.147, ink],
    [-0.202, 0.146, gold],
    [-0.198, 0.145, gold],
    [-0.193, 0.143, "#6c1515"],
    [-0.177, 0.139, "#b42920"],
    [-0.14, 0.123, "#c42f22"],
    [-0.092, 0.09, "#911816"],
    [-0.067, 0.063, "#750e16"],
    [-0.057, 0.059, gold],
    [-0.051, 0.056, gold],
    [-0.042, 0.052, plum],
    [0.036, 0.048, "#670e15"],
    [0.042, 0.051, gold],
    [0.048, 0.052, pale],
    [0.059, 0.054, plum],
    [0.08, 0.067, "#960f19"],
    [0.123, 0.096, "#be2a1b"],
    [0.166, 0.127, "#b42114"],
    [0.19, 0.14, "#851411"],
    [0.195, 0.143, gold],
    [0.2, 0.145, gold],
    [0.207, 0.145, ink],
    [0.219, 0.149, ink]
  ], 32, "x");
  const at = (x, r, a) => [x, r * sin(a), r * cos(a)];
  for (const dir of [-1, 1]) {
    const profile = [
      [0.207, 0.148, ink],
      [0.208, 0.155, gold],
      [0.211, 0.159, ink],
      [0.215, 0.161, "#6b2620"],
      [0.218, 0.161, "#98492c"],
      [0.219, 0.16, gold],
      [0.222, 0.16, "#eec87b"],
      [0.225, 0.158, "#c8874c"],
      [0.227, 0.153, "#a77050"],
      [0.228, 0.151, "#dfa96e"],
      [0.229, 0.142, "#e5b77f"],
      [0.2295, 0.126, "#ffe0a6"],
      [0.23, 0.086, "#ffe7b8"],
      [0.23, 0.02, "#fbe0b1"],
      [0.23, 0, "#f3d8ab"]
    ];
    if (dir < 0) profile.reverse();
    b.lathe(profile.map(([x, r, c]) => [x * dir, r, c]), 36, "x");
  }
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    const l = at(-0.217, 0.16, a), r = at(0.217, 0.16, a + TAU / 24);
    for (const k of [l, r]) b.bead(...k, 58e-4, pale, 55e-4, 6);
    const s = at(-0.052, 0.156, a + 55e-4), t = at(-0.052, 0.156, a - 55e-4);
    b.rod(l, s, 26e-4, "#f8de9a");
    b.rod(s, r, 26e-4, "#ffebb3");
    b.rod(l, t, 26e-4, "#f8de9a");
    b.rod(t, at(0.217, 0.16, a - TAU / 24), 26e-4, "#ffe5a9");
    b.grid(4, 1, (k, j, v, u) => {
      const A = a + (v - 0.5) * (j ? 0.128 : 0.101);
      return [...at(-0.069 + 0.049 * u, 0.159 + 2e-3 * sin(v * Math.PI), A), k === 0 || k === 4 ? "#72121c" : "#e04124"];
    });
    b.rod(at(-0.029, 0.162, a - 0.062), at(-0.029, 0.162, a + 0.062), 18e-4, gold);
    b.bead(...at(-0.051, 0.162, a), 37e-4, pale, 37e-4, 5);
  }
  b.done({ emissive: 1116676 });
});
function plumPaper(ctx) {
  const { canvas } = ctx, grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#ffeaba");
  grad.addColorStop(0.52, "#fff5df");
  grad.addColorStop(1, "#e3b669");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const stroke = (path, width, paint) => {
    ctx.beginPath();
    ctx.moveTo(...path[0]);
    for (const p of path.slice(1)) ctx.lineTo(...p);
    ctx.strokeStyle = paint;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  const dot = (x, y, r, paint) => {
    ctx.fillStyle = paint;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = ["#bcc7b440", "#91a9a250", "#526e7050"][k];
    ctx.beginPath();
    ctx.moveTo(0, 360);
    for (let x = 0; x < 770; x += 5) {
      const y = 150 + k * 26 + 31 * sin(x * 0.03 + k * 2) + 19 * sin(x * 0.064 + k) + 3 * sin(x * 1.34) + 36 * sin(x * 0.01 + k);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(770, 370);
    ctx.fill();
  }
  stroke([[0, 263], [75, 211], [121, 206], [169, 157], [234, 148]], 15, "#462529");
  stroke([[102, 211], [163, 160], [220, 149], [270, 116], [327, 111], [387, 52]], 8, "#44222d");
  stroke([[231, 140], [249, 128], [244, 90], [281, 37]], 4, "#39222a");
  stroke([[155, 173], [170, 106], [153, 73]], 5, "#462025");
  stroke([[164, 119], [213, 90]], 3, "#462025");
  stroke([[270, 116], [337, 136], [375, 126]], 4, "#351c23");
  stroke([[332, 109], [350, 69], [342, 37]], 3, "#5c2430");
  stroke([[378, 62], [424, 47], [459, 13]], 3, "#5c2430");
  stroke([[189, 157], [216, 183], [249, 183]], 3, "#492532");
  let i = 0;
  for (const [x, y, r] of [[143, 156, 21], [178, 126, 15], [189, 154, 17], [225, 143, 18], [250, 114, 12], [264, 78, 18], [200, 92, 10], [223, 186, 13], [168, 90, 9], [289, 111, 21], [320, 133, 10], [336, 75, 14], [361, 86, 9], [375, 122, 12], [406, 52, 14], [305, 111, 7], [332, 39, 7], [377, 57, 12], [439, 43, 6], [278, 42, 5], [243, 180, 7]]) {
    const paint = ["#c51638", "#a20027", "#e8414a", "#d81131"][i++ % 4];
    for (let j = 0; j < 5; j++) {
      const a = TAU * j / 5 + i;
      dot(x + 0.6 * r * sin(a), y + 0.6 * r * cos(a), r * 0.57, paint);
    }
    dot(x, y, 0.28 * r, "#ffca62");
    for (let j = 0; j < 5; j++) dot(x + 0.42 * r * sin(j * 1.256), y + 0.42 * r * cos(j * 1.256), 1.2, "#ffdb94");
  }
  for (const [x, y, r] of [[484, 96, 1.15], [535, 72, 0.83], [584, 104, 0.55]]) {
    stroke([[x - 20 * r, y - 11 * r], [x - 8 * r, y - 9 * r], [x, y], [x + 8 * r, y - 9 * r], [x + 18 * r, y - 12 * r]], 3.2 * r, "#29232a");
  }
  ctx.strokeStyle = "#aa1831";
  ctx.lineWidth = 3;
  ctx.strokeRect(608, 151, 19, 23);
  stroke([[613, 167], [613, 157], [622, 157], [622, 169], [618, 169], [618, 163]], 2.3, "#aa1831");
}
var makeFan = prop("Plum blossom folding fan", (T4, g) => {
  const paper = surface(T4, g, "Painted silk"), sticks = surface(T4, g, "Bamboo and silk knot");
  const map = painting(T4, 768, 384, plumPaper);
  const n = 18, ang = (i) => (i / n - 0.5) * Math.PI * 0.7;
  const polar = (i, r, z = 0) => [sin(ang(i)) * r, cos(ang(i)) * r, z];
  paper.grid(2 * n, 1, (i, j) => {
    const [x, y, z] = polar(i / 2, j ? 0.36 : 0.126, (i % 2 ? -1 : 1) * (j ? 6e-3 : 2e-3));
    return [x, y, z, i % 2 ? "#f0e7df" : "#ffffff", 0.5 + x / 0.68, (y - 0.03) / 0.34];
  });
  for (let i = 0; i <= n; i++) {
    const edge = i === 0 || i === n;
    sticks.rod(polar(i, -9e-3), polar(i, edge ? 0.362 : 0.134, 4e-3), edge ? 57e-4 : 41e-4, edge ? ink : "#c18333", edge ? 53e-4 : 21e-4, 6);
    if (edge) sticks.rod(polar(i, 0.032, 3e-3), polar(i, 0.36, 0.011), 19e-4, pale, 19e-4);
    else sticks.rod(polar(i, 0.126, 3e-3), polar(i, 0.359, 6e-3), 18e-4, gold, 8e-4);
    if (i === n) continue;
    for (const radius of [0.128, 0.347, 0.358]) for (const j of [0, 0.5]) {
      const z = radius * 0.017 * (j === 0 ? 1 : -1);
      sticks.rod(polar(i + j, radius, z), polar(i + j + 0.5, radius, -z), radius === 0.347 ? 13e-4 : 28e-4, radius === 0.347 ? "#b96e2d" : gold);
    }
  }
  sticks.bead(0, 0, 3e-3, 0.016, ink);
  sticks.bead(0, 0, 0.016, 9e-3, pale);
  sticks.rod([0, 0, 0], [-0.015, -0.065, 0], 26e-4, scarlet);
  sticks.bead(-0.015, -0.066, 0, 7e-3, gold);
  sticks.rod([-0.015, -0.07, 0], [-0.022, -0.126, 0], 47e-4, plum, 0.0104, 9);
  sticks.bead(-0.016, -0.076, 0, 78e-4, scarlet);
  paper.done({ map, shininess: 8, specular: 1446929 });
  sticks.done();
});
var makeParasol = prop("Crimson ceremonial parasol", (T4, g) => {
  const b = surface(T4, g, "Vermilion silk, lacquered handle and gilding");
  b.lathe([
    [-0.3, 1e-3, gold],
    [-0.296, 0.019, pale],
    [-0.282, 0.018, gold],
    [-0.274, 0.014, "#49121d"],
    [-0.08, 0.014, "#5c1a15"],
    [-0.075, 0.015, gold],
    [-0.068, 0.015, gold],
    [-0.063, 0.014, ink],
    [0.069, 0.014, ink],
    [0.071, 0.015, gold],
    [0.083, 0.015, pale],
    [0.086, 0.014, "#692217"],
    [0.78, 0.014, "#7c251b"],
    [0.79, 0.018, gold],
    [0.81, 0.02, pale],
    [0.822, 0.027, "#822118"],
    [0.84, 0.028, gold],
    [0.854, 0.024, pale],
    [0.866, 0.014, "#6b1513"],
    [1.31, 0.014, "#7a1a16"],
    [1.335, 0.068, gold],
    [1.355, 0.061, "#db852e"],
    [1.37, 0.04, pale],
    [1.376, 0.018, ink],
    [1.39, 0.018, gold],
    [1.414, 0.045, gold],
    [1.434, 0.043, pale],
    [1.457, 0.026, gold],
    [1.492, 2e-3, pale],
    [1.492, 0, gold]
  ], 16);
  const ribs = 24, m = 4, at = (a, r, y) => [r * sin(a), y, r * cos(a)];
  const canopy = [
    [0.805, 1.09, gold],
    [0.804, 1.102, pale],
    [0.797, 1.108, "#be001a"],
    [0.736, 1.146, "#db001d"],
    [0.729, 1.151, gold],
    [0.722, 1.155, gold],
    [0.713, 1.16, "#b70022"],
    [0.58, 1.231, "#e20a30"],
    [0.35, 1.298, "#f71936"],
    [0.156, 1.331, "#f60b29"],
    [0.149, 1.333, pale],
    [0.142, 1.334, gold],
    [0.136, 1.334, "#aa0625"],
    [0.045, 1.341, "#e11026"]
  ];
  b.grid(ribs * m, canopy.length - 1, (i, j, t) => {
    const [r, y, c] = canopy[j], u = i % m / m;
    return [...at(TAU * t, r, y - 0.016 * r * sin(Math.PI * u)), c];
  }, true);
  for (let k = 0; k < ribs; k++) {
    const a = k / ribs * TAU;
    b.rod(at(a, 0.017, 0.84), at(a, 0.576, 1.217), 5e-3, "#e09e4b", 4e-3);
    b.rod(at(a, 0.014, 1.323), at(a, 0.349, 1.287), 54e-4, gold, 48e-4);
    b.rod(at(a, 0.349, 1.287), at(a, 0.581, 1.22), 47e-4, gold, 47e-4);
    b.rod(at(a, 0.581, 1.22), at(a, 0.808, 1.085), 47e-4, gold, 51e-4);
    b.bead(...at(a, 0.809, 1.093), 0.012, pale, 0.011, 6);
  }
  for (const tier of [0, 1]) {
    const low = tier === 0, radius = low ? 0.775 : 0.809;
    const rows = low ? [[0, "#91122d"], [0.011, pale], [0.026, "#b00422"], [0.063, "#d90522"], [0.122, plum], [0.16, "#8c021e"]] : [[0, gold], [9e-3, pale], [0.014, "#b1041f"], [0.059, "#fa1235"], [0.071, "#e31128"], [0.078, gold], [0.084, "#bf1230"]];
    b.grid(ribs * 8, rows.length - 1, (i, j, t) => {
      const u = i % 8 / 8, [h, col2] = rows[j];
      const drop = (1 - h / rows[rows.length - 1][0]) * (low ? 0.044 : 0.031) * sin(Math.PI * u);
      const r = radius + 9e-3 * sin(Math.PI * u) + 2e-3 * cos(6 * Math.PI * u);
      return [...at(t * TAU, r, (low ? 0.942 : 1.018) + h - drop), col2];
    }, true);
  }
  for (let i = 0; i < ribs; i++) {
    const a = TAU * i / ribs;
    if (!(i % 2)) {
      b.rod(at(a, 0.785, 0.96), at(a, 0.785, 0.912), 29e-4, gold);
      b.bead(...at(a, 0.785, 0.915), 0.012, pale, 0.014, 6);
      b.rod(at(a, 0.785, 0.902), at(a, 0.785, 0.818), 8e-3, "#d50831", 0.018, 8);
      b.bead(...at(a, 0.785, 0.889), 0.012, gold, 8e-3, 6);
    }
    const A = a + Math.PI / ribs;
    b.grid(8, 1, (k, j, t) => {
      const r = j ? k % 2 ? 0.012 : 0.027 : 0;
      return [...at(A + r * sin(t * TAU) / 0.823, 0.824, 1.039 + r * cos(t * TAU)), j ? gold : pale];
    }, true);
  }
  b.done({ specular: 2496535, shininess: 21 });
});
var makeLantern = prop("Cheongsachorong", (T4, g) => {
  const b = surface(T4, g, "Handle, trim and pendants"), c = surface(T4, g, "Lit two-tone silk");
  const w = 0.083;
  for (let i = 0; i < 4; i++) {
    const a = i * TAU / 4, x = w * (sin(a) + cos(a)), z = w * (cos(a) - sin(a));
    b.rod([x, -0.345, z], [x, -0.079, z], 38e-4, ink);
    const axis = (u, y, h = w) => [h * sin(a) + u * cos(a), y, h * cos(a) - u * sin(a)];
    const trim = (u, y) => axis((u * 2 - 1) * w, y, w + 1e-3 + 6e-3 * sin(Math.PI * u));
    for (const j of [-0.081, -0.095, -0.205, -0.327, -0.343]) {
      const edge = j === -0.081 || j === -0.343;
      for (let k = 0; k < 6; k++) b.rod(trim(k / 6, j), trim((k + 1) / 6, j), edge ? 6e-3 : 34e-4, edge ? ink : gold);
    }
    b.rod([x, -0.343, z], [x, -0.367, z], 26e-4, gold);
    b.bead(x, -0.372, z, 6e-3, pale, 9e-3, 6);
    b.rod([x, -0.375, z], [x, -0.422, z], 4e-3, "#da1723", 9e-3, 6);
    const silk3 = [
      [-0.344, "#ab0018"],
      [-0.321, "#d4000b"],
      [-0.275, "#ff2709"],
      [-0.236, "#e90b07"],
      [-0.206, "#b30011"],
      [-0.205, "#011658"],
      [-0.159, "#0e3ca1"],
      [-0.119, "#022579"],
      [-0.081, "#021445"]
    ];
    c.grid(6, silk3.length - 1, (k, j, t) => {
      const [y, col2] = silk3[j], shine = sin(Math.PI * t), heat = j === 2 ? shine ** 3 * 0.68 : j === 3 ? shine ** 3 * 0.18 : j === 6 ? shine * 0.13 : 0;
      const color = new T4.Color(col2).lerp(new T4.Color(j >= 5 ? "#80c6ff" : "#ffbc58"), heat).multiplyScalar((0.55 + 0.54 * shine) * (j >= 5 ? 1.4 : 1.7));
      return [...axis((t * 2 - 1) * w, y, w + 6e-3 * shine), color];
    });
  }
  b.lathe([[-0.345, 0, gold], [-0.343, w * Math.SQRT2, gold]], 4, "y", Math.PI / 4);
  b.lathe([[-0.081, w * Math.SQRT2, ink], [-0.077, 0.104, gold], [-0.068, 0.078, "#321623"], [-0.064, 1e-3, ink]], 4, "y", Math.PI / 4);
  let prev = [-w, -0.079, 0];
  for (let i = 1; i <= 12; i++) {
    const v = i * Math.PI / 12, p = [-w * cos(v), -0.079 + 0.079 * sin(v), 0];
    b.rod(prev, p, 45e-4, i >= 5 && i <= 8 ? gold : ink);
    prev = p;
  }
  b.done();
  c.done({}, true);
  const map = painting(T4, 64, 64, (ctx) => {
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgba(255,240,200,1)");
    glow.addColorStop(0.35, "rgba(255,134,45,.47)");
    glow.addColorStop(0.7, "rgba(255,100,35,.12)");
    glow.addColorStop(1, "rgba(255,110,15,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
  });
  if (map) {
    const sprite = new T4.Sprite(new T4.SpriteMaterial({ map, depthWrite: false, transparent: true, blending: T4.AdditiveBlending, opacity: 0.65 }));
    sprite.name = "Lamplight";
    sprite.position.y = -0.268;
    sprite.scale.set(0.54, 0.54, 1);
    g.add(sprite);
  }
});

// residents/silk.js
import * as T from "../vendor/three.module.min.js";
var PI = Math.PI;
var tau = PI * 2;
var { sin: sin2, cos: cos2 } = Math;
var cache = {};
function silk(base, shade3, theme, trim = "#ffe2a3") {
  const key = [base, shade3, theme, trim].join();
  if (cache[key]) return cache[key];
  const c = document.createElement("canvas");
  c.width = theme === "skirt" ? 768 : 384;
  c.height = c.width / 2;
  const g = c.getContext("2d"), W = 1024, H = 512;
  g.scale(c.width / W, c.height / H);
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, shade3);
  grad.addColorStop(0.29, base);
  grad.addColorStop(0.7, base);
  grad.addColorStop(1, shade3);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const oval2 = (x, y, a, b, angle, fill) => {
    g.beginPath();
    g.ellipse(x, y, a, b, angle, 0, tau);
    g.fillStyle = fill;
    g.fill();
  };
  function flower(x, y, d, ct, cc, n = 6) {
    for (let i = 0; i < n; i++) {
      let a = tau * i / n;
      oval2(x + 0.51 * d * sin2(a), y + 0.51 * d * cos2(a), 0.255 * d, 0.49 * d, -a, ct);
    }
    oval2(x, y, 0.26 * d, 0.26 * d, 0, cc);
    for (let i = 0; i < n; i++) {
      let a = tau * i / n;
      oval2(x + 0.32 * d * sin2(a), y + 0.32 * d * cos2(a), 0.055 * d, 0.055 * d, 0, cc);
    }
  }
  for (let j = 0; j < 11; j++) for (let i = -1; i <= 16; i++) {
    const x = i * 64 + j % 2 * 32, y = j * 52;
    g.globalAlpha = 0.07;
    flower(x, y, 13, trim, "#fffcea", 8);
    g.globalAlpha = 0.047;
    g.strokeStyle = trim;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(x - 32, y);
    g.quadraticCurveTo(x - 2, y - 2, x, y - 26);
    g.quadraticCurveTo(x + 2, y - 2, x + 32, y);
    g.quadraticCurveTo(x + 2, y + 2, x, y + 26);
    g.quadraticCurveTo(x - 2, y + 2, x - 32, y);
    g.stroke();
  }
  g.globalAlpha = 0.048;
  for (let j = 0; j < H; j += 3) {
    g.fillStyle = "#fff9d0";
    g.fillRect(0, j, W, 1);
  }
  g.globalAlpha = 1;
  function bar(y, h, col2) {
    g.fillStyle = col2;
    g.fillRect(0, y, W, h);
  }
  function frieze(y, n, h, rose) {
    const w = W / n;
    for (let i = -1; i <= n; i++) {
      const x = i * w;
      g.save();
      g.translate(x, y);
      g.scale(0.55 * w / 30, h / 30);
      g.globalAlpha = 0.92;
      for (let j of [-1, 1]) {
        g.strokeStyle = trim;
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(0, 2);
        g.bezierCurveTo(j * 9, -14, j * 21, 6, j * 29, -6);
        g.stroke();
        oval2(j * 12, -5, 5.2, 2.2, j * 0.55, trim);
        oval2(j * 19, 2, 5.5, 2.2, -j * 0.35, trim);
        oval2(j * 23, -5, 1.6, 1.6, 0, "#fffbed");
      }
      flower(0, 0, 10, rose, trim);
      g.restore();
    }
  }
  if (theme === "skirt" || theme === "jewel") {
    bar(465, 47, shade3);
    bar(461, 2, trim);
    bar(468, 1, trim);
    bar(501, 3, trim);
    bar(509, 3, trim);
    frieze(484, 20, 30, "#fffdea");
    for (let i = -1; i <= 16; i++) {
      const x = i * 64 + 18, y = 452 - i % 2 * 30;
      g.strokeStyle = trim;
      g.globalAlpha = 0.83;
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(x - 11, y + 9);
      g.bezierCurveTo(x - 5, y - 10, x + 18, y - 19, x + 9, y - 53);
      g.stroke();
      for (let j of [-1, 1]) {
        oval2(x + 6 * j, y - 14 + j * 7, 6, 2, 0.68 * j, trim);
        oval2(x + 9 + 6 * j, y - 36 + j * 6, 5, 2, 0.72 * j, trim);
      }
      flower(x - 4, y - 5, 10, "#ffccd2", trim, 5);
      flower(x + 11, y - 45, 6, "#fffdf2", trim, 5);
      flower(x + 10, y - 25, 5, trim, "#ac4151", 5);
      g.globalAlpha = 1;
    }
  } else if (theme === "sleeve") {
    bar(441, 67, shade3);
    bar(448, 3, trim);
    bar(497, 2, trim);
    frieze(474, 7, 43, trim);
    bar(503, 9, "#fff5e8");
  } else if (theme === "coat") {
    bar(485, 27, shade3);
    bar(484, 2, trim);
    bar(504, 2, trim);
  } else if (theme === "belt") {
    bar(18, 11, trim);
    bar(486, 11, trim);
    frieze(250, 18, 456, trim);
  }
  g.globalAlpha = 1;
  let seed = 17;
  const rand = () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  const weave = document.createElement("canvas");
  weave.width = 128;
  weave.height = 72;
  const cg = weave.getContext("2d"), hi = cg.createImageData(128, 72);
  for (let i = 0; i < hi.data.length; i += 4) {
    const v = rand() > 0.5 ? 255 : 0;
    hi.data[i] = hi.data[i + 1] = hi.data[i + 2] = v;
    hi.data[i + 3] = rand() * 13;
  }
  cg.putImageData(hi, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = g.createPattern(weave, "repeat");
  g.fillRect(0, 0, c.width, c.height);
  if (theme === "skirt" || theme === "coat") {
    const fold = g.createLinearGradient(0, 0, c.width, 0);
    for (let i = 0; i < 16; i++) {
      fold.addColorStop(i / 16, "#ffe7bf12");
      fold.addColorStop((i + 0.53) / 16, "#10091826");
    }
    fold.addColorStop(1, "#ffe7bf12");
    g.fillStyle = fold;
    g.fillRect(0, 0, c.width, c.height);
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 2;
  return cache[key] = new T.MeshPhongMaterial({ map, side: T.DoubleSide, shininess: 23, specular: 2630954 });
}
function fabric(group2, mat2, n, m) {
  const geo = new T.BufferGeometry(), ix = [], uv = [], a = new T.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3);
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    uv.push(i / n, 1 - j / m);
    if (i < n && j < m) {
      let p = j * (n + 1) + i;
      ix.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2);
    }
  }
  geo.setIndex(ix);
  geo.setAttribute("position", a);
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  const mesh = new T.Mesh(geo, mat2);
  mesh.frustumCulled = false;
  group2.add(mesh);
  function update(f) {
    for (let j = 0; j <= m; j++) {
      const ring = f(j, j / m);
      for (let i = 0; i <= n; i++) {
        let w = (i / n - 0.5) * tau, pt = ring(w, sin2(w), cos2(w));
        a.setXYZ(j * (n + 1) + i, pt[0], pt[1], pt[2]);
      }
    }
    a.needsUpdate = true;
    geo.computeVertexNormals();
  }
  return update;
}
function bodice(group2, mat2, layers) {
  const u = fabric(group2, mat2, 40, layers.length - 1);
  u((j) => {
    const [y, x, z, d = 0] = layers[j];
    return (w, s, c) => [x * s, y, d + z * c];
  });
}

// residents/actors.js
var { sin: sin3, cos: cos3, pow, abs, max, min, sqrt, PI: PI2 } = Math;
var tau2 = 2 * PI2;
var V = (...a) => new T2.Vector3(...a);
var U = V(0, 1, 0);
var col = {};
var mat = (c) => typeof c === "string" ? col[c] ?? (col[c] = new T2.MeshPhongMaterial({ color: c, shininess: 12, specular: 1381399, side: T2.DoubleSide })) : c;
function place(p, g, x = 0, y = 0, z = 0) {
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
function group(p, ...a) {
  return place(p, new T2.Group(), ...a);
}
var ovalGeo = new T2.SphereGeometry(1, 10, 7);
function oval(p, c, x, y, z, w, h, d) {
  let g = place(p, new T2.Mesh(ovalGeo, mat(c)), x, y, z);
  g.scale.set(w, h, d);
  return g;
}
function rod(p, c, r, k = r) {
  let g = place(p, new T2.Mesh(new T2.CylinderGeometry(k, r, 1, 10), mat(c)));
  const update = function(a, b) {
    let d = b.clone().sub(a);
    g.position.lerpVectors(a, b, 0.5);
    g.scale.y = d.length();
    g.quaternion.setFromUnitVectors(U, d.normalize());
    return g;
  };
  update.node = g;
  return update;
}
function braid(p, c, pts, r) {
  return place(p, new T2.Mesh(new T2.TubeGeometry(new T2.CatmullRomCurve3(pts.map((a) => V(...a))), 14, r, 6, false), mat(c)));
}
function ribbon(p, c, pts, w) {
  const a = [], ix = [], q = new T2.CatmullRomCurve3(pts.map((x) => V(...x)));
  for (let k = 0; k <= 18; k++) {
    let b = q.getPoint(k / 18), d = q.getTangent(k / 18), x = -d.y * w * 0.5, y = d.x * w * 0.5;
    a.push(b.x - x, b.y - y, b.z, b.x + x, b.y + y, b.z);
    let i = k * 2;
    if (k) ix.push(i - 2, i - 1, i, i - 1, i + 1, i);
  }
  let g = new T2.BufferGeometry();
  g.setAttribute("position", new T2.Float32BufferAttribute(a, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return place(p, new T2.Mesh(g, mat(c)));
}
var gold2 = "#ffd488";
var ivory = "#fff9e9";
var ink2 = "#13192b";
function shade(p) {
  let c = document.createElement("canvas");
  c.width = c.height = 96;
  const ctx = c.getContext("2d"), g = ctx.createRadialGradient(48, 48, 0.1, 48, 48, 48);
  g.addColorStop(0, "#021433bf");
  g.addColorStop(0.4, "#0d20339a");
  g.addColorStop(1, "#14284f00");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  let m = place(p, new T2.Mesh(new T2.PlaneGeometry(1.28, 1.08), new T2.MeshBasicMaterial({ map: new T2.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, toneMapped: false })), 0, 9e-3, 0.045);
  m.rotation.x = -PI2 / 2;
  return m;
}
var wardrobe = {
  drummer: ["#c42339", "#8d0e39", "#167d91", "#155079", "#791538", "#e9b791", 0.96],
  scholar: ["#fcf6e1", "#ab9c94", "#ede6da", "#ac9b92", "#263c63", "#e5ac88", 1.035],
  lady: ["#f6e5ce", "#d3905b", "#16836c", "#063c52", "#a61737", "#edbc97", 0.958],
  guard: ["#ab1734", "#5d1734", "#9c2936", "#71152c", "#1d3354", "#daa07b", 1.016],
  attendant: ["#df97a4", "#b3366c", "#724470", "#252464", "#98204d", "#edbc97", 0.93]
};
function makeActor(kind) {
  const [upper, deep, skirt, lower, tie, skin2, scale] = wardrobe[kind], drum = kind === "drummer", fan = kind === "scholar", guard = kind === "guard", man = fan || guard, lamp = kind === "attendant", lady = kind === "lady";
  const actor = new T2.Group();
  actor.name = kind;
  actor.scale.setScalar(scale);
  shade(actor);
  const body = group(actor), pivot = group(body, 0, 0.91), chest = group(pivot, 0, -0.91);
  const head = place(chest, makeHead(T2, lamp ? "lady" : kind), 0, 1.493, 8e-3);
  rod(chest, skin2, 0.064, 0.052)(V(0, 1.38, 2e-3), V(0, 1.536, 6e-3));
  const chestMat = silk(upper, deep, "chest"), sleeveMat = silk(upper, deep, "sleeve");
  const outer = guard ? "#142f53" : fan ? "#24344b" : upper;
  const layers = [[1.444, 0.07, 0.072], [1.417, 0.169, 0.092], [1.37, 0.208, 0.113], [1.304, 0.191, 0.125, 6e-3], [1.23, 0.172, 0.119, 0.011], [1.15, 0.164, 0.12, 5e-3], [1.12, 0.178, 0.136]];
  if (man) layers.push([1.06, 0.174, 0.133], [0.985, 0.183, 0.136], [0.925, 0.2, 0.149], [0.89, 0.205, 0.152]);
  bodice(chest, man ? silk(outer, ink2, "chest") : chestMat, layers);
  for (let s of [-1, 1]) {
    const path = [[s * 0.051, 1.451, 0.037], [s * 0.081, 1.407, 0.091], [s * 0.068, 1.373, 0.115], [s * 0.022, 1.315, 0.137], [-s * 0.032, 1.254, 0.14], [-s * 0.106, 1.18, 0.117]];
    if (man) path.push([-s * 0.148, 1.06, 0.086], [-s * 0.156, 0.984, 0.08]);
    if (s === 1) path.splice(4);
    const shift = s === -1 ? 0.011 : 3e-3;
    ribbon(chest, man ? upper : tie, path.map(([x, y, z]) => [x, y, z + shift]), man ? 0.068 : 0.052);
    ribbon(chest, ivory, path.slice(0, s === 1 ? 4 : 6).map(([x, y, z]) => [x - s * 0.013, y + 6e-3, z + 6e-3 + shift]), 0.019);
  }
  if (man) {
    bodice(chest, silk(guard ? "#af2020" : "#31425a", guard ? "#581523" : ink2, "belt"), [[1.047, 0.185, 0.148], [0.992, 0.191, 0.151]]);
    if (guard) for (let i = -3; i < 4; i++) {
      let a = i * 0.38;
      const o = oval(chest, gold2, 0.19 * sin3(a), 1.019, 0.151 * cos3(a), 0.023, 0.018, 6e-3);
      o.rotation.y = a;
    }
  } else {
    bodice(chest, silk(tie, deep, "belt"), [[1.162, 0.176, 0.139], [1.104, 0.194, 0.148]]);
  }
  if (lady || lamp) {
    const fur = lamp ? "#f9dfd4" : "#fff4ea";
    for (let s of [-1, 1]) {
      const pad = oval(chest, fur, s * 0.146, 1.354, 0, 0.134, 0.079, 0.145);
      pad.rotation.z = -s * 0.42;
      braid(chest, fur, [[0, 1.443, -0.049], [s * 0.09, 1.427, 0.024], [s * 0.164, 1.371, 0.095], [s * 0.149, 1.326, 0.141], [s * 0.07, 1.278, 0.145], [0, 1.269, 0.145]], 0.036);
      for (let i = 0; i < 16; i++) oval(chest, fur, s * (0.016 + 0.015 * i), 1.252 + 0.079 * sin3(i * 0.22), 0.143 - i * i * 22e-5, 0.021, 0.023 + 4e-3 * sin3(i * 6), 0.019);
    }
    oval(chest, gold2, 0, 1.27, 0.188, 0.031, 0.028, 0.012);
    oval(chest, skirt, 0, 1.27, 0.198, 0.02, 0.019, 9e-3);
  }
  const knot = group(chest, 0.073, man ? 1.025 : 1.224, 0.139);
  const kc = man ? guard ? gold2 : "#556a92" : tie;
  oval(knot, kc, 0, 0, 0.019, 0.028, 0.023, 0.019);
  if (!man) braid(knot, kc, [[0, 0, 0.019], [-0.054, 0.018, 0.016], [-0.12, 0.024, 0.015], [-0.122, 1e-3, 0.018], [-0.058, -8e-3, 0.024], [0, 0, 0.025]], 0.013);
  const streamers = group(knot);
  ribbon(streamers, kc, [[0, 0, 0.016], [-0.024, -0.087, 0.03], [-0.031, -0.201, 0.056], [-6e-3, -0.313, 0.083], [0.02, -0.405, 0.121]], 0.033);
  ribbon(streamers, man ? kc : deep, [[6e-3, 3e-3, 0.02], [0.023, -0.09, 0.019], [0.052, -0.153, 0.025], [0.054, -0.25, 0.048], [0.077, -0.279, 0.06]], 0.03);
  if (!man) {
    const norigae = group(knot, -0.09, -0.09, 0.026);
    braid(norigae, gold2, [[0, 0, 0], [4e-3, -0.07, 0.014], [0, -0.134, 0.027]], 35e-4);
    oval(norigae, gold2, 0, -0.134, 0.031, 0.025, 0.025, 9e-3);
    oval(norigae, "#0eafa4", 0, -0.134, 0.039, 0.016, 0.017, 6e-3);
    for (let i = -2; i <= 2; i++) rod(norigae, i % 2 ? gold2 : "#f09448", 2e-3, 5e-3)(V(0, -0.156, 0.03), V(i * 8e-3, -0.271 + abs(i) * 6e-3, 0.059));
  }
  const top = man ? 0.969 : 1.145, hem = man ? fan ? 0.131 : 0.193 : drum ? 0.092 : 0.057;
  const cloth = fabric(body, silk(skirt, lower, man ? "coat" : "skirt"), 108, 16);
  const legs = [], arms = [];
  for (let s of [-1, 1]) {
    let footShade = shade(actor);
    footShade.scale.set(0.19, 0.39, 1);
    let feet = group(actor), sole = guard ? ink2 : man ? "#222837" : tie;
    oval(feet, sole, 0, 0.044, 0.024, 0.054, 0.043, 0.126);
    oval(feet, guard ? "#34222d" : ivory, 0, 0.071, -0.011, 0.048, 0.04, 0.079);
    oval(feet, sole, 0, 0.065, 0.112, 0.044, 0.024, 0.053).rotation.x = -0.24;
    let shin = rod(actor, guard ? ink2 : ivory, 0.043, 0.075), trouser = rod(actor, guard ? "#303242" : man ? "#efe7d0" : ivory, 0.057, 0.087);
    legs.push({ s, feet, shin, trouser, footShade });
    const sleeve = fabric(chest, sleeveMat, 22, 13), hand = group(chest);
    oval(hand, skin2, 0, 0, 0, 0.034, 0.046, 0.04);
    oval(hand, skin2, -s * 0.025, 0.011, 0.011, 0.016, 0.032, 0.017).rotation.x = -0.47;
    for (let k = -1; k <= 2; k++) oval(hand, skin2, s * 0.013, 0.014 * k - 0.01, 0.026, 0.021, 0.0102, 0.019);
    const arm = { s, sleeve, hand, wrist: rod(chest, skin2, 0.035, 0.033) };
    if (drum) {
      arm.stick = rod(chest, "#e6b778", 7e-3, 5e-3);
      arm.end = oval(chest, s < 0 ? "#fff4c1" : "#803934", 0, 0, 0, 0.012, 0.012, 0.012);
    }
    arms.push(arm);
  }
  const prop2 = drum ? place(chest, makeJanggu(T2), 0.062, 0.992, 0.305) : fan ? place(chest, makeFan(T2)) : guard ? place(chest, makeParasol(T2)) : lamp ? place(chest, makeLantern(T2)) : null;
  if (drum) {
    prop2.position.z = 0.342;
    prop2.rotation.set(0.05, -0.24, 0.282, "ZYX");
    ribbon(chest, "#f5d674", [[-0.151, 1.409, 0.028], [-0.118, 1.367, 0.106], [-0.039, 1.29, 0.154], [0.096, 1.203, 0.16], [0.2, 1.096, 0.231]], 0.044);
    ribbon(chest, "#d8413a", [[-0.151, 1.409, 0.03], [-0.118, 1.367, 0.11], [-0.039, 1.29, 0.157], [0.096, 1.203, 0.164], [0.2, 1.096, 0.235]], 0.022);
    ribbon(chest, "#fbd988", [[-0.159, 1.4, 0.032], [-0.135, 1.387, -0.082], [2e-3, 1.25, -0.134], [0.169, 1.101, -0.065], [0.19, 1.047, 0.118]], 0.038);
  }
  const jacket = man ? fabric(body, silk(outer, ink2, "coat"), 88, 12) : null;
  function move(t, p = 5.42 * t, stride = 0.205) {
    const turn = sin3(1.32 * t), phase = cos3(p), rise = cos3(p * 2), hop = drum ? 0.025 * (1 - rise) : 9e-3 * (1 - rise), sway = (drum ? 0.056 : 0.022) * sin3(p);
    body.position.set(sway, hop, 0);
    pivot.rotation.set((drum ? 0.058 : fan ? 0.045 : 0.019) + 0.014 * sin3(2 * p), drum ? 0.29 * sin3(p * 0.5) : 0.079 * phase, drum ? -0.115 * sin3(p) : -0.028 * sin3(p), "YXZ");
    head.userData.blink?.(t);
    head.rotation.set((drum ? -0.047 : fan ? 0.047 : 0.015) + 0.031 * sin3(2 * p - 0.5) + 0.032 * sin3(t * 1.21), 0.19 * sin3(1.3 * t) + 0.08 * cos3(0.79 * t) - 0.48 * pivot.rotation.y, (drum ? 0.072 : 0.025) * sin3(p + 0.3));
    streamers.rotation.set(-0.095 - 0.072 * sin3(1.6 * p), 0.08 * sin3(p), 0.175 * sin3(p - 0.5));
    for (let { s, feet, shin, trouser, footShade } of legs) {
      const walk = s * phase, fl = max(0, -s * sin3(p)), up = fl * fl * (drum ? 0.16 : 0.078);
      let x = s * (drum ? 0.119 : 0.093) + 0.01 * fl, z = (fl > 0 ? walk : Math.asin(walk) * 2 / PI2) * stride;
      footShade.position.set(x, 7e-3, z + 0.025);
      footShade.material.opacity = max(0, 0.98 - 9 * up);
      feet.position.set(x, up, z);
      feet.rotation.set(fl * (0.17 - 0.37 * walk), s * 0.096, 0);
      const ankle = V(x, 0.071 + up, z - 0.018), knee = V(x + s * 9e-3, 0.461 + up * 0.5, z * 0.51 + 0.077 * fl + 0.018);
      shin(ankle, ankle.clone().lerp(knee, 0.64));
      trouser(ankle.clone().lerp(knee, 0.28), knee);
    }
    function row(v, coat) {
      const k = v * v, r = man ? 0.193 + 0.102 * v + 0.036 * k : 0.172 + 0.3 * pow(v, 0.77) + (drum ? 0.063 : -0.045) * k;
      const y = top - (top - hem) * v + v * (coat ? 0.012 : 0) - v * hop * 0.66;
      return (w, s, c) => {
        const pleat = 16 * w + 0.57 * sin3(w * 4) + 0.29 * cos3(7 * w) + 1.21 * v * turn + 0.5 * sin3(p - v * 4) * v;
        const f = 1 + (0.043 + 0.016 * v) * cos3(pleat) + 0.022 * cos3(2 * pleat + 0.82 * sin3(3 * w)) + 0.024 * sin3(7 * w - 1.6 * v + 0.53 * turn) + 0.013 * sin3(9 * w + 5 * v + t * 1.94);
        let x = (r + (coat ? 0.028 : 0)) * s * f, z = (r * (man ? 0.78 : 0.864) + (coat ? 0.029 : 0)) * f * c;
        if (man) z += 0.056 * c * k * s * phase;
        let a = 0.04 * sin3(p - v) + (drum ? 0.19 : 0.064) * v * turn;
        return [x * cos3(a) + z * sin3(a) - k * sway * 0.6, y + 5e-3 * sin3(5 * w) + k * ((drum ? 0.038 : 0.011) * sin3(w * 3 + p) + 0.025 * phase * s), z * cos3(a) - x * sin3(a) + 0.014 * k * sin3(p)];
      };
    }
    cloth((j, v) => row(v, false));
    if (man) jacket((j, v) => {
      let fn = row(v, true);
      return (w) => {
        w = w * 0.852 + PI2;
        return fn(w, sin3(w), cos3(w));
      };
    });
    for (let { s, hand, sleeve, stick, end, wrist } of arms) {
      let shoulder = V(s * 0.168, 1.356, 6e-3), h = V(s * 0.266, 0.83, 0.058 - 0.184 * s * phase);
      if (drum) {
        const a = (1 + cos3(p * 2 + (s === 1 ? PI2 : 0))) * 0.5;
        const b = pow(a, 1.22), lift = pow(a, 1.55) * (0.5 + 0.5 * cos3(p * 0.5 + s));
        const target = V(s * 0.233, 0.048, 0.039).applyEuler(prop2.rotation).add(prop2.position);
        h = target.clone().add(V(s * (0.156 + 0.052 * b), 0.215 + 0.155 * b + 0.29 * lift, -0.082 - 0.08 * b));
        const dir = target.clone().sub(h);
        dir.y += 0.516 * b + 0.72 * lift;
        dir.x += s * 0.267 * b;
        dir.z += 0.081 * b;
        dir.normalize();
        const tip = h.clone().addScaledVector(dir, 0.278);
        stick(h.clone().addScaledVector(dir, -0.073), tip);
        end.position.copy(tip);
      } else if (fan && s === -1) {
        h.set(-0.185 - 0.064 * turn, 1.12 + 0.066 * sin3(1.85 * t), 0.313 + 0.03 * phase);
        prop2.position.copy(h);
        prop2.rotation.set(-0.28 + 0.21 * sin3(3.4 * t), 0.17 * sin3(t), 0.01 + 0.29 * cos3(1.45 * t));
      } else if (guard && s === 1) {
        h.set(0.304, 1.137 + 0.025 * phase, 0.253);
        prop2.position.copy(h);
        prop2.rotation.set(0.012 * sin3(p) - pivot.rotation.x, -0.11, -0.19 - pivot.rotation.z + 0.014 * sin3(p));
      } else if (lamp && s === 1) {
        h.set(0.402, 1.056 + 0.034 * phase, 0.197 + 0.06 * sin3(p));
        prop2.position.copy(h);
        prop2.rotation.set(0.21 * sin3(p), 0.29 * sin3(p), 0.047 * phase);
      } else if (lady || lamp) {
        h.set(s * (lady ? 0.016 : 0.093), 1.046 - s * 0.023 + 0.015 * sin3(p), 0.211);
      }
      hand.position.copy(h);
      hand.rotation.y = lady ? -s * 1.15 : -s * 0.44;
      let d = h.clone().sub(shoulder), mid = shoulder.clone().lerp(h, 0.5), l = d.length();
      let away = V(s * 0.49, -0.96, -0.36);
      away.addScaledVector(d, -away.dot(d) / (l * l)).normalize();
      const elbow = mid.addScaledVector(away, sqrt(max(1e-3, 0.31 * 0.31 - l * l * 0.25)));
      const path = new T2.QuadraticBezierCurve3(shoulder, elbow.clone().multiplyScalar(1.86).addScaledVector(mid, -0.86), h);
      wrist(path.getPoint(0.866), h);
      let side = V(0, 0, 1);
      sleeve((j, v) => {
        let u = v * (lady ? 0.988 : 0.957), surf = path.getPoint(u), axis = path.getTangent(u);
        side = side.addScaledVector(axis, -side.dot(axis)).normalize();
        let vert = axis.clone().cross(side).normalize();
        const bell = sin3(PI2 * v), r = (0.073 + 0.019 * bell + 1e-3 * v) * (0.988 + 0.025 * cos3(29 * v + 3.2 * phase)) * (j === 0 ? 0.83 : j === 13 ? 0.62 : 1), drop = (man ? 0.159 : 0.084) * sin3(PI2 * v * 0.84) * (0.68 + 0.32 * abs(axis.x));
        return (w, S, C) => {
          let pt = surf.clone().addScaledVector(side, r * C * (1 + 0.044 * sin3(w * 7 + v * 5))).addScaledVector(vert, r * S * (1 + 0.056 * cos3(w * 6 + v * 3)));
          pt.y -= drop * pow(0.5 - 0.5 * vert.y * S - 0.5 * side.y * C, 1.5);
          return pt.toArray();
        };
      });
    }
  }
  move(0);
  const animated = new Set(arms.flatMap((a) => [a.hand, a.end, a.stick?.node, a.wrist.node]));
  for (const a of arms) batch(a.hand);
  for (const l of legs) batch(l.feet);
  batch(streamers);
  batch(knot);
  batch(chest, animated);
  return { actor, move };
}
function batch(parent, keep = /* @__PURE__ */ new Set()) {
  const meshes = parent.children.filter((o) => o.isMesh && !o.material.map && !o.material.transparent && !o.material.vertexColors && !keep.has(o));
  if (meshes.length < 2) return;
  const data = [], norm = [], colors = [], idx = [], pt = new T2.Vector3(), nt = new T2.Matrix3();
  for (const m of meshes) {
    m.updateMatrix();
    nt.getNormalMatrix(m.matrix);
    const g = m.geometry, base = data.length / 3;
    for (let i = 0; i < g.attributes.position.count; i++) {
      pt.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m.matrix);
      data.push(pt.x, pt.y, pt.z);
      pt.fromBufferAttribute(g.attributes.normal, i).applyNormalMatrix(nt);
      norm.push(pt.x, pt.y, pt.z);
      colors.push(...m.material.color);
    }
    if (g.index) {
      for (const i of g.index.array) idx.push(i + base);
    } else for (let i = 0; i < g.attributes.position.count; i++) idx.push(i + base);
    parent.remove(m);
  }
  const geo = new T2.BufferGeometry();
  for (const [k, a] of [["position", data], ["normal", norm], ["color", colors]]) geo.setAttribute(k, new T2.Float32BufferAttribute(a, 3));
  geo.setIndex(idx);
  parent.add(new T2.Mesh(geo, new T2.MeshPhongMaterial({ vertexColors: true, side: T2.DoubleSide, shininess: 14, specular: 1249553 })));
}

// residents/pets.js
var TAU2 = Math.PI * 2;
var { PI: PI3, cos: cos4, sin: sin4, abs: abs2, sqrt: sqrt2, max: max2, min: min2, pow: pow2 } = Math;
var cream = 16775399;
var pearl = 16777210;
var ivory2 = 16773332;
var wheat = 15257512;
var shade2 = 11769987;
var silk2 = 1322864;
var blue = 5541561;
var ice = 12379371;
var jade = 4699819;
var gold3 = 16761937;
var red = 14811941;
var rug = 9372697;
var berry = 11798826;
var black = 2104096;
var pair = [-1, 1];
var caches = /* @__PURE__ */ new WeakMap();
function textures(T4) {
  if (caches.has(T4)) return caches.get(T4);
  function paint(w, h, fn) {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    fn(c.getContext("2d"), w, h);
    const m = new T4.CanvasTexture(c);
    m.colorSpace = T4.SRGBColorSpace;
    m.anisotropy = 4;
    return m;
  }
  const badge = paint(512, 224, (b, w, h) => {
    b.fillStyle = "#061637";
    b.fillRect(0, 0, w, h);
    const metal = b.createLinearGradient(0, 0, 0, h);
    metal.addColorStop(0, "#bd6c21");
    metal.addColorStop(0.32, "#ffe798");
    metal.addColorStop(0.66, "#ffd96e");
    metal.addColorStop(1, "#c27e21");
    b.strokeStyle = metal;
    b.lineWidth = 10;
    b.strokeRect(8, 8, w - 16, h - 16);
    b.textAlign = "center";
    b.textBaseline = "middle";
    b.fillStyle = metal;
    b.font = "bold 222px Georgia,serif";
    b.fillText("037", w / 2, 123, 414);
  });
  const shadows = paint(96, 96, (b) => {
    const g = b.createRadialGradient(48, 48, 1, 48, 48, 48);
    for (const [stop, v] of [[0, 0.96], [0.35, 0.71], [0.73, 0.24], [1, 0]]) g.addColorStop(stop, "rgba(25,38,73," + v + ")");
    b.fillStyle = g;
    b.fillRect(0, 0, 96, 96);
  });
  const robes = [false, true].map((bear) => paint(1024, 512, (b, w, h) => {
    const grad = b.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, bear ? "#eddab1" : "#0e193b");
    grad.addColorStop(0.08, bear ? "#fff3d4" : "#243d80");
    grad.addColorStop(0.65, bear ? "#fff9ea" : "#192b60");
    grad.addColorStop(1, bear ? "#f0d8aa" : "#06183d");
    b.fillStyle = grad;
    b.fillRect(0, 0, w, h);
    const stripe = (y, l, c) => {
      b.fillStyle = c;
      b.fillRect(0, y, w, l);
    };
    for (let i = 0; i < w; i += 4) {
      b.fillStyle = "rgba(255,235,206,.025)";
      b.fillRect(i, 0, 1.6, h);
    }
    b.strokeStyle = bear ? "#bf8b47" : "#ffca6b";
    b.lineWidth = 3;
    for (let row = 0; row < 3; row++) for (let j = -1; j <= 16; j++) {
      const x = (j + row % 2 * 0.5) * 64, y = 418 + row * 23;
      for (let r = 12; r <= 33; r += 9) {
        b.beginPath();
        b.arc(x, y, r, PI3, TAU2);
        b.stroke();
      }
    }
    for (let j = 0; j < 10; j++) for (let row = 0; row < 4; row++) {
      const x = (j + row % 2 * 0.5) * 102.4, y = 69 + row * 86;
      b.save();
      b.translate(x, y);
      b.globalAlpha = 0.28;
      b.lineWidth = 2;
      for (let k = 0; k < 5; k++) {
        b.rotate(TAU2 / 5);
        b.beginPath();
        b.ellipse(0, 11, 6, 12, 0, 0, TAU2);
        b.stroke();
      }
      b.restore();
    }
    for (const y of [14, 28, 476, 492]) stripe(y, y === 14 || y === 492 ? 8 : 3, bear ? "#c18945" : "#f6be5b");
  }));
  const a = { badge, shadows, robes };
  caches.set(T4, a);
  return a;
}
function parts(T4, owner, label) {
  const points = [], indices = [], rgb = [], uv = [], normals = [], colors = /* @__PURE__ */ new Map();
  const v = (x, y, z, c, u = 0, w = 0, n = null) => {
    points.push(x, y, z);
    if (typeof c === "number") {
      if (!colors.has(c)) colors.set(c, new T4.Color(c));
      c = colors.get(c);
    }
    rgb.push(c.r, c.g, c.b);
    uv.push(u, w);
    normals.push(n);
  };
  function patch(x, y, fn, wrap = false) {
    const base = points.length / 3, width = wrap ? x : x + 1;
    for (let j = 0; j <= y; j++) for (let i = 0; i < width; i++) v(...fn(i / x, j / y, i, j));
    for (let j = 0; j < y; j++) for (let i = 0; i < x; i++) {
      const a = base + j * width + i, b = base + j * width + (i + 1) % width;
      indices.push(a, b, a + width, b, b + width, a + width);
    }
  }
  function ball(x, y, z, w, h, d, col2, n = 10, m = 7, tilt = 0) {
    patch(n, m, (u, t) => {
      const s = sin4(t * PI3), a = TAU2 * u, X = w * s * sin4(a), Y = -h * cos4(t * PI3);
      return [x + X * cos4(tilt) - Y * sin4(tilt), y + Y * cos4(tilt) + X * sin4(tilt), z + d * s * cos4(a), col2];
    }, true);
  }
  function rod2(a, b, r, c, r2 = r, k = 5) {
    const dir = new T4.Vector3().fromArray(b).sub(new T4.Vector3().fromArray(a)).normalize();
    const right = new T4.Vector3(Math.abs(dir.z) > 0.91 ? 1 : 0, 0, Math.abs(dir.z) > 0.91 ? 0 : 1).cross(dir).normalize();
    const front = right.clone().cross(dir);
    patch(k, 1, (u, t) => {
      const A = t ? b : a, R = t ? r2 : r, X = R * sin4(TAU2 * u), Z = R * cos4(TAU2 * u);
      return [A[0] + X * right.x + Z * front.x, A[1] + X * right.y + Z * front.y, A[2] + X * right.z + Z * front.z, c];
    }, true);
  }
  function wisp(x, y, z, dx, dy, dz, w, col2, n) {
    const l = sqrt2(dx * dx + dy * dy) || 1, i = points.length / 3;
    const X = dy / l * w, Y = -dx / l * w;
    v(x - X, y - Y, z, col2, 0, 0, n);
    v(x + X, y + Y, z, col2, 0, 0, n);
    v(x + dx, y + dy, z + dz, col2, 0, 0, n);
    if (n[2] >= 0) indices.push(i, i + 1, i + 2);
    else indices.push(i + 1, i, i + 2);
  }
  function done(options = {}, basic = false) {
    const g = new T4.BufferGeometry();
    g.setAttribute("position", new T4.Float32BufferAttribute(points, 3));
    g.setAttribute("color", new T4.Float32BufferAttribute(rgb, 3));
    if (options.map) g.setAttribute("uv", new T4.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    normals.forEach((n, i) => {
      if (n) g.attributes.normal.setXYZ(i, ...n);
    });
    const mat2 = basic ? new T4.MeshBasicMaterial({ vertexColors: true, side: T4.DoubleSide, ...options }) : new T4.MeshPhongMaterial({
      vertexColors: true,
      side: T4.DoubleSide,
      shininess: 19,
      specular: 1380879,
      emissive: 657157,
      ...options
    });
    const obj = new T4.Mesh(g, mat2);
    obj.name = label;
    owner.add(obj);
    return obj;
  }
  return { ball, patch, rod: rod2, wisp, done };
}
function fluff(b, R, x, y, z, rx, ry, rz, count, len, tint = cream) {
  for (let i = 0; i < count; i++) {
    const a = R() * TAU2, Y = 2 * R() - 1, X = sin4(a) * sqrt2(1 - Y * Y), Z = cos4(a) * sqrt2(1 - Y * Y), l = len * (0.52 + R() * 0.69), w = 0.6 + R() * 1.56;
    b.wisp(
      x + rx * X * 0.976,
      y + ry * Y * 0.976,
      z + rz * Z * 0.976,
      l * (X * 0.8 + (R() - 0.5) * 0.62),
      l * (Y * 0.84 - 0.58),
      l * Z * 0.87,
      w,
      R() < 0.42 ? pearl : tint,
      [X, Y, Z]
    );
  }
}
function face(T4, parent, bear, R) {
  const b = parts(T4, parent, "Winter coat and whiskers");
  const rx = bear ? 111 : 104, ry = bear ? 107 : 103, rz = bear ? 103 : 96;
  b.ball(0, 0, 0, rx, ry, rz, cream, 26, 16);
  fluff(b, R, 0, 0, 0, rx, ry, rz, 780, bear ? 6 : 8);
  for (const s of pair) {
    if (bear) {
      b.ball(s * 75, 78, -17, 33, 35, 27, ivory2, 14, 9, -s * 0.41);
      b.ball(s * 76, 78, 2, 21, 22, 10, shade2, 12, 7, -s * 0.41);
      b.ball(s * 73, 75, 7, 18, 18, 8, wheat, 10, 6);
      fluff(b, R, s * 75, 78, -17, 34, 35, 27, 124, 7);
    } else {
      b.patch(24, 13, (u, t) => {
        const a = u * TAU2, l = sin4(t * PI3) ** 0.57;
        return [s * (102 - 22 * t + 13 * sin4(PI3 * t)) + 41 * l * sin4(a), -96 + t * 174, 11 + 70 * l * cos4(a), u < 0.25 || u > 0.75 ? cream : ivory2];
      }, true);
      for (let i = 0; i < 14; i++) {
        const a = (i / 13 - 0.5) * 3.6;
        b.patch(5, 4, (u, t) => {
          const w = sin4(PI3 * t) ** 0.56, x = 100 - 23 * t + 14 * sin4(PI3 * t) + 44 * w * cos4(a);
          return [s * x + 4.7 * w * sin4(TAU2 * u), -97 + t * 176, 11 + (71 * sin4(a) + 4 * cos4(TAU2 * u)) * w, i % 3 ? cream : ivory2];
        }, true);
      }
      for (let i = 0; i < 174; i++) {
        const a = TAU2 * R(), f = 0.28 * R() + 0.019, l = sin4(f * PI3) ** 0.57;
        b.wisp(
          s * (102 - 22 * f + 13 * sin4(PI3 * f)) + 40 * l * sin4(a),
          -96 + f * 174,
          12 + 70 * l * cos4(a),
          -3 * s + sin4(a) * 5,
          -8 - R() * 12,
          3 * cos4(a),
          1.8,
          cream,
          [0.5 * s, -0.5, 0.7]
        );
      }
    }
  }
  const muzzle = bear ? 139 : 113;
  if (bear) b.ball(0, -24, 84, 53, 50, 64, pearl, 16, 10);
  b.ball(0, -57, muzzle - 25, 43, 20, 29, ivory2, 13, 8);
  for (const s of pair) {
    b.ball(s * 20, -34, muzzle - 11, 34, bear ? 32 : 31, 28, pearl, 14, 9, s * 0.23);
    fluff(b, R, s * 20, -34, muzzle - 11, 34, 31, 28, 108, bear ? 4 : 6);
  }
  b.done({ specular: 460293, emissive: 2170134 });
  const eyes = parts(T4, parent, "Eyes, nose and small smile");
  const ey = bear ? 10 : 8, ex = bear ? 50 : 45, ez = bear ? 86 : 81, r = bear ? 12.6 : 15;
  for (const s of pair) {
    eyes.ball(s * ex, ey, ez - 6, r + 7, r + 7, 10, bear ? 12166030 : 11897705, 14, 8);
    eyes.ball(s * ex, ey, ez, r + 1.5, r + 1.7, r * 0.81, 2234400, 14, 9);
    eyes.ball(s * ex, ey, ez + 3, r - 1, r + 1, r * 0.78, 3745052, 14, 8);
    eyes.ball(s * ex, ey + 2, ez + 6, r * 0.77, r * 0.74, r * 0.66, 591890, 13, 8);
    eyes.ball(s * ex - 3, ey + r * 0.45, ez + r * 0.99, 2.7, 2.7, 1.9, 16777215, 7, 5);
    eyes.ball(s * ex + 4, ey - r * 0.22, ez + r * 1.08, 1.3, 1.3, 1, 13421823, 5, 4);
    const smile = [[0, -44, muzzle + 15], [s * 9, -50, muzzle + 15], [s * 21, -51, muzzle + 14], [s * 29, -47, muzzle + 15]];
    for (let j = 0; j < 3; j++) eyes.rod(smile[j], smile[j + 1], 1.75, 3745834, j === 2 ? 0.72 : 1.75);
  }
  eyes.patch(16, 10, (u, t) => {
    const l = sin4(t * PI3) ** 0.68;
    return [(t * 17 + 12) * l * sin4(TAU2 * u), -37 + t * 30, muzzle + 16 + 12 * l * cos4(TAU2 * u), t > 0.84 ? 2696752 : 1051924];
  }, true);
  for (const s of pair) eyes.ball(s * 10, -24, muzzle + 26, 4, 3, 2, 394249, 7, 5, s * 0.43);
  eyes.rod([0, -33, muzzle + 20], [0, -47, muzzle + 12], 1.6, black);
  eyes.done({ shininess: 62, specular: 4470064, emissive: 65795 });
  if (!bear) {
    const knot = parts(T4, parent, "Maru\u2019s topknot and yellow silk ribbon");
    for (let i = 0; i < 24; i++) {
      const a = TAU2 * i / 24, dx = sin4(a) * (27 + R() * 17), dz = cos4(a) * 21, dy = 38 + R() * 23;
      knot.patch(5, 4, (u, t) => {
        const r2 = 8 * sin4(t * PI3) ** 0.64;
        return [dx * t * t + r2 * cos4(TAU2 * u), 90 + dy * sin4(t * PI3 * 0.6), 4 + dz * t * t + r2 * sin4(TAU2 * u), i % 3 === 0 ? ivory2 : pearl];
      }, true);
    }
    for (const s of pair) {
      knot.patch(12, 5, (u, t) => {
        const q = TAU2 * u;
        return [s * (t * 43 + 2), 97 + 7 * t + (7 + 11 * t) * sin4(q), 58 + sin4(t * PI3) * 9 + (5 + 4 * t) * cos4(q), u < 0.24 ? 16767488 : 16756736];
      }, true);
      knot.patch(4, 4, (u, t) => [
        s * (6 + 31 * t + (u - 0.5) * 14),
        98 - 23 * t + (u - 0.5) * 11 + (t === 1 && u === 0.5 ? 7 : 0),
        61 + 21 * t + 3 * sin4(t * PI3),
        u === 0 ? 15111424 : 16760576
      ]);
    }
    knot.ball(0, 98, 68, 11, 12, 10, 16760832);
    knot.rod([0, 89, 27], [0, 98, 63], 8, 15312384, 8);
    knot.done({ specular: 3482390, emissive: 7156992, shininess: 20 });
  }
}
function outfit(T4, root, bear, R, maps) {
  const r = bear ? 136 : 101, h = bear ? 126 : 99, d = bear ? 273 : 191;
  const b = parts(T4, root, "Hanbok collar");
  b.ball(0, 0, 0, r, h, d, cream, 18, 10);
  b.ball(0, 57, d * 0.67, bear ? 99 : 80, 115, bear ? 90 : 74, ivory2, 13, 9);
  const vest = parts(T4, root, bear ? "Quilted ivory baeja" : "Young master\u2019s indigo vest");
  vest.patch(40, 12, (u, t) => {
    const a = TAU2 * (u - 0.5), l = 0.9 + 0.18 * sin4(t * PI3), plo = 1 + 0.018 * cos4(a * 18) * (1 - t);
    return [r * l * plo * sin4(a), h * l * plo * cos4(a) + 12, d * ((bear ? 1.51 : 1.72) * t - 0.91) + sin4(a * 9) * 4 * (1 - t), 16777215, u, t];
  });
  vest.done({ map: maps.robes[+bear], shininess: 24, specular: 2958878 });
  if (bear) {
    b.patch(28, 12, (u, t, i, j) => {
      const a = u * TAU2, f = t * TAU2, depth = 33 * sin4(f);
      return [
        (104 + 24 * cos4(f)) * sin4(a),
        64 + (98 + 24 * cos4(f)) * cos4(a) + 0.48 * depth,
        183 + depth - 0.5 * (101 + 24 * cos4(f)) * cos4(a),
        j % 4 === 0 ? berry : j % 2 === 0 ? red : 12125728
      ];
    }, true);
    b.ball(-108, 21, 216, 36, 40, 31, red, 10, 8);
    for (const k of [0, 1]) {
      const p = (u, t) => [
        -107 - 38 * sin4(t * 2.2) - k * t * 23 + 10 * cos4(PI3 * u),
        21 - (150 - 53 * k) * t + 8 * sin4(PI3 * u),
        217 - 106 * t * k + 33 * (u - 0.5) + 15 * sin4(t * 6)
      ];
      b.patch(8, 10, (u, t, i, j) => [...p(u, t), j === 8 || j === 10 ? rug : i % 2 ? red : berry]);
      for (let i = 0; i < 8; i++) {
        const a = p(i / 7, 1);
        b.rod(a, [a[0] - R() * 9, a[1] - R() * 12 - 13, a[2] + 6], 2.4, berry, 1.3);
      }
    }
  } else {
    b.ball(0, 5, 145, 86, 91, 60, silk2, 15, 9);
    for (const s of pair) {
      b.patch(3, 6, (u, t) => [s * (73 - 81 * t + (u - 0.5) * 26), 80 - 71 * t - (u - 0.5) * 17, 166 + 43 * sin4(t * PI3 * 0.5) + s * 2, u < 0.2 ? gold3 : pearl]);
      b.patch(6, 4, (u, t) => [s * (42 * t + 3), 3 + 6 * t + (7 + 7 * t) * sin4(TAU2 * u), 214 + 5 * cos4(TAU2 * u), u > 0.5 ? blue : ice], true);
      b.rod([s * 8, 0, 212], [s * 43, -24, 211], 4, ice, 7);
    }
    b.ball(0, 2, 221, 9, 10, 9, jade, 9, 6);
    const num = parts(T4, root, "037");
    num.patch(10, 1, (u, t) => [(u - 0.5) * 133, -77 + t * 57, 219 - 9 * (2 * u - 1) ** 2 - 10 * t, 16777215, u, t]);
    num.done({ map: maps.badge }, true);
  }
  b.done({ emissive: bear ? 1180419 : 920585 });
}
function leg(T4, frame, sign, front, bear, R) {
  const thigh = new T4.Group(), ankle = new T4.Group();
  frame.add(thigh, ankle);
  const b = parts(T4, thigh, "Sleeve and leg"), paw = parts(T4, ankle, "Paw");
  const size = bear ? 1.32 : 1;
  b.ball(0, -24, 0, 44 * size, 49 * size, 45 * size, cream, 11, 8);
  b.patch(12, 7, (u, t) => {
    const l = size * (31 + t * 13 + 6 * sin4(t * PI3)), a = TAU2 * u;
    return [
      l * sin4(a),
      t * 172 - 184,
      l * cos4(a) + (front ? -1 : 1) * 16 * sin4(PI3 * t),
      t < 0.21 ? cream : t < 0.28 ? ivory2 : t < 0.3 && !bear ? gold3 : t < 0.47 ? ivory2 : cream
    ];
  }, true);
  b.done({ emissive: 1380364 });
  paw.ball(0, 0, 6, 33 * size, 26 * size, 40 * size, cream, 10, 7);
  for (const d of [-1, 0, 1]) {
    paw.ball(d * 18 * size, -8 * size, (31 - 4 * abs2(d)) * size, 13 * size, 15 * size, 18 * size, pearl, 7, 4);
    if (bear) paw.rod([d * 18 * size, -9 * size, (47 - 4 * abs2(d)) * size], [d * 18 * size, -14 * size, (53 - 4 * abs2(d)) * size], 2.8, shade2, 0.8);
  }
  fluff(paw, R, 0, 0, 10, 33 * size, 26 * size, 39 * size, 54, 5);
  paw.done({ emissive: 1512465 });
  const contact = new T4.Mesh(new T4.PlaneGeometry(135 * size, 162 * size), new T4.MeshBasicMaterial({
    map: textures(T4).shadows,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -3
  }));
  contact.rotation.x = -PI3 / 2;
  frame.add(contact);
  const x = sign * (bear ? 79 : 60), z = front ? bear ? 145 : 99 : bear ? -165 : -113;
  const down = new T4.Vector3(0, -1, 0), axis = new T4.Vector3();
  return (phase, amp, offset, sway) => {
    const a = phase + (sign < 0 ? PI3 : 0) + (front ? 0 : PI3 + 0.33), move = amp * sin4(a), rise = max2(0, -cos4(a)) ** 2;
    const y = 26 * size + amp * 0.57 * rise;
    ankle.position.set(x, y, z - move);
    contact.position.set(x, 4.5, z - move + 6);
    contact.material.opacity = 0.68 - 0.48 * rise * min2(1, amp / 44);
    ankle.rotation.x = amp * 36e-4 * rise;
    thigh.position.set(x + sway, offset - 8, z);
    axis.subVectors(ankle.position, thigh.position);
    thigh.scale.y = axis.length() / 181;
    thigh.quaternion.setFromUnitVectors(down, axis.normalize());
  };
}
function makePet(T4, kind = "maru") {
  const bear = kind === "bear", actor = new T4.Group(), frame = new T4.Group(), body = new T4.Group(), head = new T4.Group(), tail = new T4.Group();
  actor.name = bear ? "Kkubeogi" : "Maru 037";
  const size = bear ? 1.82 : 1.02;
  frame.scale.setScalar(1e-3 * size);
  actor.add(frame);
  frame.add(body);
  body.add(head, tail);
  let seed = 37;
  const R = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const maps = textures(T4);
  face(T4, head, bear, R);
  outfit(T4, body, bear, R, maps);
  const end = parts(T4, tail, "Tail");
  if (bear) end.ball(0, 0, 0, 32, 37, 36, cream);
  else {
    end.patch(14, 12, (u, t) => {
      const r = 11 + 23 * sin4(PI3 * t) ** 0.7, a = TAU2 * u, q = t * PI3;
      return [sin4(a) * r, 78 - 78 * cos4(q) + cos4(a) * r * cos4(q), -62 * sin4(q) + cos4(a) * r * sin4(q) + 50 * t, cream];
    }, true);
    end.ball(0, 143, 58, 29, 26, 40, pearl, 10, 6);
    fluff(end, R, 0, 143, 58, 29, 26, 40, 122, 9);
  }
  tail.position.set(0, 10, bear ? -260 : -170);
  end.done({ emissive: 1578770 });
  const legs = pair.flatMap((s) => [true, false].map((f) => leg(T4, frame, s, f, bear, R)));
  const plane = new T4.Mesh(new T4.PlaneGeometry(bear ? 620 : 417, bear ? 900 : 660), new T4.MeshBasicMaterial({
    map: maps.shadows,
    transparent: true,
    opacity: 0.59,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2
  }));
  plane.rotation.x = -PI3 / 2;
  plane.position.set(0, 4, 13);
  frame.add(plane);
  let last = 0, v = 0, phase = bear ? 0.79 : 0;
  function move(t, speed = 0) {
    const w = min2(2.9, abs2(speed) / size), f = w < 0.018 ? 0 : min2(3.15, 0.92 + w * 1.55);
    const dt = t - last;
    if (dt < 0 || dt > 0.45) phase = t * TAU2 * f;
    else phase += TAU2 * dt * (v + f) * 0.5;
    last = t;
    v = f;
    const amp = f ? min2(bear ? 80 : 67, w * 1e3 / (4.7 * f)) : 0;
    const sway = sin4(phase) * amp * 0.082, offset = (bear ? 251 : 216) + abs2(cos4(phase)) * amp * 0.16 + sin4(t * 3) * 1.7;
    body.position.set(sway, offset, 0);
    body.rotation.z = amp * 7e-4 * sin4(phase);
    body.rotation.y = 63e-5 * amp * cos4(phase);
    const look = sin4(t * 1.38) * 0.17 + 0.34 * sin4(t * 0.68) ** 7;
    head.position.set(0, (bear ? 103 : 144) + 3 * cos4(phase * 2 + 0.21), bear ? 257 : 166);
    head.rotation.set(-0.048 + 0.055 * sin4(t * 2.12) + amp * 87e-5 * cos4(phase * 2 - 0.32), look, 0.043 * sin4(t * 1.68) - 0.155 * sin4(t * 0.71) ** 7, "YXZ");
    tail.rotation.z = sin4(t * (bear ? 4.8 : 9.7)) * (bear ? 0.14 : 0.54);
    tail.rotation.y = sin4(t * 9.7 + 0.23) * 0.41;
    for (const walk of legs) walk(phase, amp, offset, sway);
  }
  move(0, 0);
  return { actor, move };
}

// residents/sharks.js
var PI4 = Math.PI;
var TAU3 = 2 * PI4;
var { sin: sin5, cos: cos5, abs: abs3, max: max3, min: min3 } = Math;
var clamp = (t) => max3(0, min3(1, t));
function ease(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
var skins = /* @__PURE__ */ new WeakMap();
var finGrain = /* @__PURE__ */ new WeakMap();
function grain(T4) {
  if (finGrain.has(T4)) return finGrain.get(T4);
  const n = 128, p = new Uint8Array(n * n * 4);
  let seed = 295;
  for (let i = 0; i < p.length; i += 4) {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    const light = 209 + (seed >>> 27) + 8 * sin5((i >> 2) * 0.11 + (i >> 9) * 0.14) + (seed % 37 === 0 ? 19 : 0);
    p[i] = p[i + 1] = p[i + 2] = min3(255, light);
    p[i + 3] = 255;
  }
  const map = new T4.DataTexture(p, n, n);
  map.wrapS = map.wrapT = T4.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T4.LinearMipmapLinearFilter;
  map.magFilter = T4.LinearFilter;
  map.needsUpdate = true;
  finGrain.set(T4, map);
  return map;
}
function skin(T4, ink3) {
  let pair2 = skins.get(T4);
  if (!pair2) {
    pair2 = [];
    skins.set(T4, pair2);
  }
  const id = +ink3;
  if (pair2[id]) return pair2[id];
  const W = 768, H = 384, bytes = new Uint8Array(W * H * 4);
  let seed = ink3 ? 4907 : 973;
  const rnd = () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296;
  const grid = Float32Array.from({ length: 65536 }, () => rnd() - 0.5);
  function noise(x, y) {
    const a = x | 0, b = y | 0, u = ease(x - a), v = ease(y - b), l = (b & 255) << 8, k = (b + 1 & 255) << 8, i = a & 255, j = a + 1 & 255;
    return ((1 - u) * grid[l + i] + u * grid[l + j]) * (1 - v) + ((1 - u) * grid[k + i] + u * grid[k + j]) * v;
  }
  const back = ink3 ? [33, 52, 78] : [91, 117, 144], side = ink3 ? [88, 110, 135] : [160, 179, 192], belly = [243, 238, 221];
  for (let y = 0, n = 0; y < H; y++) {
    const a = y * TAU3 / (H - 1), h = cos5(a), d = sin5(a);
    for (let x = 0; x < W; x++) {
      const s = x / (W - 1), z = 128 + 83 * d;
      const edge = -0.11 - 0.19 * Math.exp(-((s - 0.43) ** 2) / 0.044) + 0.098 * noise(x * 0.031, z * 0.09) + 0.11 * noise(x * 0.115, z * 0.34) + 0.069 * noise(x * 0.36, z * 0.86) + 0.042 * (rnd() - 0.5);
      const light = ease((edge - h + 0.014) * 43);
      const lev = ease((1 - h) * 0.84);
      const lateral = 2.3 * Math.exp(-(((h - 0.145) * 36) ** 2));
      let rough = 12 * noise(x * 0.026, z * 0.15) + 15 * noise(x * 0.109, z * 0.81) + 7 * noise(x * 0.33, z * 1.42) + (rnd() - 0.5) * 18 + lateral;
      if (rnd() < 0.017) rough += 30 * (rnd() - 0.12);
      if (s < 0.145 && h < 0.2 && h > -0.32 && rnd() < 0.082) rough -= 36;
      for (let k = 0; k < 3; k++) {
        const top = back[k] + (side[k] - back[k]) * lev;
        bytes[n++] = min3(255, max3(0, top + (belly[k] - top) * light + rough * (1 - light * 0.58)));
      }
      bytes[n++] = 255;
    }
  }
  const t = new T4.DataTexture(bytes, W, H);
  t.colorSpace = T4.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = T4.LinearMipmapLinearFilter;
  t.magFilter = T4.LinearFilter;
  t.anisotropy = 2;
  t.needsUpdate = true;
  pair2[id] = t;
  return t;
}
var hull = [
  [0, 1e-3, 1e-3, 0.053],
  [3e-3, 0.044, 0.029, 0.051],
  [9e-3, 0.074, 0.051, 0.048],
  [0.019, 0.111, 0.08, 0.041],
  [0.035, 0.15, 0.112, 0.033],
  [0.058, 0.188, 0.147, 0.022],
  [0.087, 0.223, 0.188, 0.011],
  [0.119, 0.257, 0.232, -2e-3],
  [0.16, 0.295, 0.286, -0.011],
  [0.212, 0.331, 0.34, -0.017],
  [0.276, 0.357, 0.386, -0.013],
  [0.33, 0.369, 0.405, -7e-3],
  [0.393, 0.363, 0.409, 2e-3],
  [0.46, 0.341, 0.389, 0.01],
  [0.53, 0.303, 0.34, 0.014],
  [0.6, 0.25, 0.271, 0.016],
  [0.68, 0.184, 0.193, 0.013],
  [0.738, 0.133, 0.133, 0.01],
  [0.78, 0.101, 0.094, 8e-3],
  [0.82, 0.081, 0.073, 0.01],
  [0.853, 0.071, 0.067, 0.014],
  [0.869, 0.061, 0.06, 0.018],
  [0.882, 0.037, 0.039, 0.022],
  [0.888, 1e-3, 1e-3, 0.023]
];
function section(s) {
  let i = 1;
  while (i < hull.length - 1 && hull[i][0] < s) i++;
  const a = hull[i - 1], b = hull[i], p = hull[max3(0, i - 2)], q = hull[min3(i + 1, hull.length - 1)];
  const dz = b[0] - a[0], f = clamp((s - a[0]) / dz), g = 1 - f;
  const interp = (k) => a[k] + (b[k] - a[k]) * ease(f) + dz * f * g * ((b[k] - p[k]) / (b[0] - p[0]) * g - (q[k] - a[k]) / (q[0] - a[0]) * f);
  return [interp(1), interp(2), interp(3)];
}
function makeShark(T4, kind = "ink") {
  const ink3 = kind !== "silver", actor = new T4.Group(), len = ink3 ? 3.4 : 3.1, scale = len / 3.4, girth = ink3 ? 1 : 0.925;
  actor.name = ink3 ? "Ink" : "Silver";
  const C = (h) => new T4.Color(h);
  const ivory3 = C("#f4ead1"), lip = C("#a9776f"), dark = C("#261822");
  const back = C(ink3 ? "#25354c" : "#71879c"), tip = C(ink3 ? "#101b29" : "#dde3dc"), fin = C(ink3 ? "#466078" : "#97adbe"), pearl2 = C("#dddedd");
  const pieces = [];
  function batch2(label, material) {
    const xyz = [], uv = [], rgb = [], ix = [], wing = [];
    function vertex(p, c, u = 0, v = 0, flap = 0) {
      xyz.push(p[0] * scale, p[1] * scale, p[2] * scale);
      uv.push(u, v);
      rgb.push(c.r, c.g, c.b);
      wing.push(flap * scale);
      return wing.length - 1;
    }
    function connect(a, b, reverse = false, close = true) {
      for (let j = 0; j < a.length - (close ? 0 : 1); j++) {
        const k = (j + 1) % a.length;
        if (reverse) ix.push(a[j], b[k], a[k], a[j], b[j], b[k]);
        else ix.push(a[j], a[k], b[k], a[j], b[k], b[j]);
      }
    }
    function build() {
      const g = new T4.BufferGeometry();
      g.setAttribute("position", new T4.Float32BufferAttribute(xyz, 3));
      g.setAttribute("color", new T4.Float32BufferAttribute(rgb, 3));
      if (material.map) g.setAttribute("uv", new T4.Float32BufferAttribute(uv, 2));
      g.setIndex(ix);
      g.computeVertexNormals();
      const mesh = new T4.Mesh(g, material);
      mesh.name = label;
      actor.add(mesh);
      const pos = g.attributes.position, nor = g.attributes.normal;
      pos.setUsage(T4.DynamicDrawUsage);
      nor.setUsage(T4.DynamicDrawUsage);
      g.boundingSphere = new T4.Sphere(new T4.Vector3(), len * 0.61);
      pieces.push({ pos, nor, original: pos.array.slice(), normal: nor.array.slice(), wing: Float32Array.from(wing) });
      return g;
    }
    return { vertex, connect, build, ix };
  }
  const skinMat = new T4.MeshStandardMaterial({ map: skin(T4, ink3), roughness: 0.48, metalness: 0.038, envMapIntensity: 1.03, vertexColors: true });
  const body = batch2("Countershaded body", skinMat);
  const fins = batch2("Swept fins", new T4.MeshStandardMaterial({ map: grain(T4), roughness: 0.49, metalness: 0.04, vertexColors: true, envMapIntensity: 1.1 }));
  const face2 = batch2("Gills and jaw", new T4.MeshStandardMaterial({ roughness: 0.49, vertexColors: true, side: T4.DoubleSide }));
  const eyes = batch2("Eyes", new T4.MeshStandardMaterial({ roughness: 0.15, metalness: 0.07, envMapIntensity: 1.5, vertexColors: true, side: T4.DoubleSide }));
  function surface2(s, a, r = 0) {
    const [w, h, y] = section(s);
    return [(w * girth + r) * sin5(a), (h * girth + r) * cos5(a) + y, (0.5 - s) * 3.4];
  }
  const stations = [];
  for (let i = 0; i < hull.length - 1; i++) {
    const s = hull[i][0], d = hull[i + 1][0] - s, n = Math.ceil(d / 0.018);
    for (let k = 0; k < n; k++) stations.push(s + d * k / n);
  }
  stations.push(0.888);
  let prev;
  for (const s of stations) {
    const ring = [];
    for (let j = 0; j <= 32; j++) {
      const a = j / 32 * TAU3, h = cos5(a);
      const occ = 1 - 0.135 * Math.exp(-(((s - 0.31) * 22) ** 2 + ((h + 0.27) * 5) ** 2)) - 0.18 * Math.exp(-(((s - 0.115) * 45) ** 2 + ((h - 0.19) * 7) ** 2));
      ring.push(body.vertex(surface2(s, a), new T4.Color(occ, occ, occ), s / 0.888, j / 32));
    }
    if (prev) body.connect(prev, ring, false, false);
    prev = ring;
  }
  const hullGeo = body.build();
  const norms = hullGeo.attributes.normal, vec2 = new T4.Vector3(), v2 = new T4.Vector3();
  for (let k = 0; k < norms.count; k += 33) {
    vec2.fromBufferAttribute(norms, k).add(v2.fromBufferAttribute(norms, k + 32)).normalize();
    for (const j of [k, k + 32]) norms.setXYZ(j, vec2.x, vec2.y, vec2.z);
  }
  pieces[0].normal = norms.array.slice();
  function foil(type, dir, rows, N2 = 12) {
    const horizontal = type === "wing" || type === "pelvic" || type === "keel", upper = type === "dorsal", tail = type === "tail";
    let prev2;
    for (let i = 0; i < rows.length; i++) {
      const [span, lead, trail, width, offset = 0] = rows[i], f = i / (rows.length - 1), row = [];
      for (let j = 0; j < N2; j++) {
        const a = j * TAU3 / N2, ch = (1 - cos5(a)) / 2, s = lead + (trail - lead) * ch;
        const thick = sin5(a) * width * (1.32 - 0.73 * ch);
        const p = horizontal ? [dir * span, offset + thick + 0.014 * sin5(PI4 * ch) * (1 - f), (0.5 - s) * 3.4] : [offset + thick, dir * span, (0.5 - s) * 3.4];
        let color = fin.clone().lerp(back, 0.24 + 0.47 * f + 0.15 * ch);
        if (upper) color.lerp(tip, ink3 ? ease((f - 0.13) * 1.5) : ease((f - 0.7) * 4));
        if (horizontal && type !== "keel" && sin5(a) < -0.02) color.lerp(pearl2, 0.83 - 0.2 * f);
        if (type === "pelvic" || type === "anal") color.lerp(pearl2, 0.39);
        if (tail) color.lerp(fin, 0.18);
        color.multiplyScalar(1.1 + 0.054 * sin5(7 * a + 16 * f) + 0.043 * cos5(11 * f - 3 * a));
        row.push(fins.vertex(p, color, s * 8, span * 2.2, horizontal ? span * ease(f) * 0.053 : 0));
      }
      if (prev2) fins.connect(prev2, row, horizontal ? dir > 0 : dir < 0);
      prev2 = row;
    }
  }
  foil("dorsal", 1, [
    [0.303, 0.309, 0.573, 0.059],
    [0.391, 0.35, 0.525, 0.056],
    [0.416, 0.375, 0.505, 0.046],
    [0.468, 0.394, 0.489, 0.038],
    [0.535, 0.406, 0.482, 0.031],
    [0.61, 0.423, 0.479, 0.023],
    [0.676, 0.443, 0.48, 0.017],
    [0.725, 0.462, 0.484, 0.012],
    [0.75, 0.476, 0.486, 7e-3],
    [0.754, 0.484, 0.485, 1e-3]
  ], 16);
  foil("small", 1, [[0.093, 0.69, 0.789, 0.026], [0.156, 0.714, 0.762, 0.018], [0.201, 0.732, 0.755, 0.011], [0.218, 0.747, 0.751, 1e-3]], 10);
  foil("anal", -1, [[0.058, 0.734, 0.816, 0.022], [0.112, 0.749, 0.799, 0.017], [0.156, 0.777, 0.791, 8e-3], [0.163, 0.787, 0.79, 1e-3]], 8);
  for (const d of [-1, 1]) {
    foil("wing", d, [
      [0.216, 0.23, 0.455, 0.048, -0.093],
      [0.317, 0.26, 0.43, 0.049, -0.122],
      [0.392, 0.275, 0.43, 0.047, -0.149],
      [0.515, 0.302, 0.424, 0.037, -0.193],
      [0.635, 0.335, 0.439, 0.03, -0.245],
      [0.736, 0.372, 0.465, 0.024, -0.301],
      [0.83, 0.412, 0.488, 0.018, -0.359],
      [0.9, 0.45, 0.51, 0.013, -0.405],
      [0.942, 0.494, 0.522, 8e-3, -0.436],
      [0.951, 0.517, 0.52, 2e-3, -0.44]
    ], 16);
    foil("pelvic", d, [[0.072, 0.547, 0.672, 0.029, -0.181], [0.16, 0.57, 0.67, 0.024, -0.219], [0.218, 0.606, 0.675, 0.015, -0.253], [0.253, 0.665, 0.672, 2e-3, -0.269]], 10);
    foil("keel", d, [[0.034, 0.765, 0.88, 0.018, 7e-3], [0.082, 0.791, 0.863, 0.01, 0.01], [0.102, 0.821, 0.825, 1e-3, 0.01]], 8);
  }
  foil("tail", 1, [
    [-0.013, 0.81, 0.916, 0.058],
    [0.041, 0.828, 0.921, 0.056],
    [0.084, 0.858, 0.926, 0.049],
    [0.15, 0.872, 0.934, 0.04],
    [0.24, 0.889, 0.945, 0.032],
    [0.335, 0.906, 0.964, 0.026],
    [0.411, 0.928, 0.975, 0.022],
    [0.441, 0.939, 0.971, 0.016],
    [0.454, 0.943, 0.981, 0.015],
    [0.506, 0.964, 0.99, 9e-3],
    [0.548, 0.99, 1, 6e-3],
    [0.554, 0.999, 1, 1e-3]
  ], 14);
  foil("tail", -1, [
    [-0.034, 0.829, 0.916, 0.056],
    [0.025, 0.842, 0.92, 0.049],
    [0.071, 0.859, 0.925, 0.041],
    [0.134, 0.874, 0.932, 0.032],
    [0.21, 0.893, 0.947, 0.027],
    [0.293, 0.915, 0.964, 0.021],
    [0.365, 0.94, 0.976, 0.015],
    [0.407, 0.963, 0.984, 9e-3],
    [0.437, 0.982, 0.989, 6e-3],
    [0.44, 0.987, 0.988, 1e-3]
  ], 14);
  fins.build();
  function disc(target, d, s, a, rx, ry, levels, N2) {
    let last2;
    const h = section(s)[1] * girth;
    for (const [r, out, color] of levels) {
      const row = [];
      for (let i = 0; i < N2; i++) {
        const ang = i * TAU3 / N2;
        row.push(target.vertex(surface2(s + r * rx * cos5(ang) / 3.4, d * (a + r * ry * sin5(ang) / h), out), color));
      }
      if (last2) target.connect(last2, row, d === -1);
      last2 = row;
    }
  }
  for (const d of [-1, 1]) {
    const eyeS = 0.1115, eyeA = 1.367;
    disc(face2, d, eyeS, eyeA, 0.042, 0.039, [
      [1.21, 9e-4, fin],
      [0.99, 3e-3, C("#625d59")],
      [0.83, 6e-3, C("#15161c")],
      [0.68, 3e-3, C("#242125")]
    ], 20);
    disc(eyes, d, eyeS, eyeA, 0.034, 0.032, [
      [1, 5e-3, C("#11151b")],
      [0.89, 8e-3, C("#151518")],
      [0.79, 0.011, C("#70513a")],
      [0.59, 0.015, C("#543921")],
      [0.54, 0.016, C("#090e14")],
      [0.19, 0.019, C("#040812")],
      [1e-3, 0.019, C("#040711")]
    ], 20);
    disc(eyes, d, eyeS - 34e-4, eyeA - 0.049, 58e-4, 45e-4, [[1, 0.0195, C("#b2d5f1")], [0.01, 0.0203, C("#ffffff")]], 9);
    disc(face2, d, 0.064, 1.854, 0.016, 0.011, [
      [1.33, 9e-4, C("#c7b8ad")],
      [1, 3e-3, C("#77635c")],
      [0.66, 35e-4, C("#2d2223")],
      [0.01, 2e-3, C("#201a22")]
    ], 12);
    for (let j = 0; j < 5; j++) {
      let last2;
      for (let l = 0; l <= 11; l++) {
        const t = l / 11, bulge = sin5(PI4 * t), s = 0.186 + 0.0149 * j + 0.0118 * bulge + t * 5e-3;
        const a = d * (1.01 + 0.032 * j + t * (1.05 - 0.047 * j)), r = 56e-4 * (0.055 + 0.945 * bulge);
        const row = [];
        for (const [k, y, c] of [[-0.63, 0, fin], [-0.19, 0.84, back], [0, 1, C(ink3 ? "#192a39" : "#405566")], [0.78, 0.53, C(ink3 ? "#22313a" : "#3f5468")], [1.16, 1.43, fin], [1.53, 0, back]]) {
          const col2 = c.clone().lerp(fin, 0.11 + 0.15 * (1 - bulge)).lerp(pearl2, ease((t - 0.59) * 3) * (j < 3 ? 0.82 : 0.64) * (k > 1 || k < 0 ? 1 : 0.44));
          row.push(face2.vertex(surface2(s + k * r * 0.591, a, 4e-4 + y * r), col2));
        }
        if (last2) face2.connect(last2, row, d < 0, false);
        last2 = row;
      }
    }
  }
  function jaw(t, dy, out) {
    const u = abs3(t), width = 0.15 + 0.85 * Math.sqrt(max3(0, 1 - u * u));
    const s = 0.062 + 0.102 * t * t - dy * 0.0112 * (1 - u * u) * width;
    const angle = PI4 - 1.196 * t - dy * t * 0.094 * width;
    return surface2(s, angle, out);
  }
  let last;
  for (let j = 0; j <= 52; j++) {
    const t = j / 26 - 1, row = [];
    for (const [dy, r, c] of [[-1.15, 1e-3, ivory3], [-0.84, 4e-3, lip], [-0.68, 4e-3, dark], [0.68, 4e-3, dark], [0.82, 5e-3, C("#634039")], [1.1, 9e-4, ivory3]]) {
      row.push(face2.vertex(jaw(t, dy, r), c));
    }
    if (last) face2.connect(last, row, false, false);
    last = row;
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < (d > 0 ? 31 : 30); i++) {
      const t = (i - (d > 0 ? 15 : 14.5)) * 0.0586;
      const s = 0.025 * (1 - 0.28 * abs3(t));
      const a = face2.vertex(jaw(t - s, d * 0.71, 59e-4), C("#ddd1ba"));
      const b = face2.vertex(jaw(t + s, d * 0.71, 57e-4), ivory3);
      const c = face2.vertex(jaw(t + 5e-3, d * (d > 0 ? -0.1 : 0.14) + 0.07 * sin5(2.1 * i), 65e-4), C("#fff9ed"));
      face2.ix.push(a, b, c);
    }
  }
  face2.build();
  eyes.build();
  const N = 112, middle = 42, ds = len / N;
  const sn = new Float32Array(N + 1), cs = new Float32Array(N + 1), X = new Float32Array(N + 1), Z = new Float32Array(N + 1);
  const initial = ink3 ? 0.29 : 3.45;
  let phase = initial, lastTime;
  function move(t, speed = 1.5) {
    const effort = clamp(abs3(speed) / 3.2), omega = TAU3 * ((ink3 ? 0.38 : 0.435) + 0.56 * effort);
    if (lastTime == null || t < lastTime || t - lastTime > 2) phase = initial + omega * t;
    else phase += omega * (t - lastTime);
    lastTime = t;
    const amp = 0.49 + 0.55 * effort;
    const finLift = sin5(phase * 0.5 + 0.52) * 0.83 + sin5(t * 1.9) * 0.24;
    const roll = 0.036 * sin5(phase - 0.15), cr = cos5(roll), sr = sin5(roll);
    for (let i = 0; i <= N; i++) {
      const s = i / N, h = clamp((s - 0.25) / 0.75);
      const angle = amp * (0.043 * cos5(phase + 1.76) * max3(0, 1 - s * 2.8) + (0.022 + 0.748 * h * h) * sin5(phase - 6.53 * h));
      sn[i] = sin5(angle);
      cs[i] = cos5(angle);
    }
    X[middle] = 0;
    Z[middle] = (0.5 - middle / N) * len;
    for (let d = -1; d <= 1; d += 2) for (let i = middle + d; i >= 0 && i <= N; i += d) {
      const k = i - d;
      X[i] = X[k] + d * 0.5 * ds * (sn[i] + sn[k]);
      Z[i] = Z[k] - d * 0.5 * ds * (cs[i] + cs[k]);
    }
    for (const { pos, nor, original: p, normal: n, wing } of pieces) {
      const a = pos.array, b = nor.array;
      for (let i = 0, j = 0; j < a.length; i++, j += 3) {
        const u = max3(0, min3(N - 1e-6, (0.5 - p[j + 2] / len) * N)), k = u | 0, v = u - k, w = 1 - v;
        const s = sn[k] * w + sn[k + 1] * v, c = cs[k] * w + cs[k + 1] * v;
        const x = p[j], y = p[j + 1] + wing[i] * finLift, xx = X[k] * w + X[k + 1] * v + c * x;
        a[j] = xx * cr - y * sr;
        a[j + 1] = y * cr + xx * sr;
        a[j + 2] = Z[k] * w + Z[k + 1] * v + s * x;
        const nx = c * n[j] - s * n[j + 2], ny = n[j + 1];
        b[j] = nx * cr - ny * sr;
        b[j + 1] = ny * cr + nx * sr;
        b[j + 2] = s * n[j] + c * n[j + 2];
      }
      pos.needsUpdate = nor.needsUpdate = true;
    }
  }
  move(0, 1.5);
  return { actor, move };
}

// residents/life.js
var { PI: PI5, sin: sin6, cos: cos6, atan2, hypot, min: min4, max: max4, abs: abs4 } = Math;
var TAU4 = PI5 * 2;
var vec = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z);
var limit = (x, lo, hi) => max4(lo, min4(hi, x));
function routes(p) {
  const west = [[-6, p + 1.48], [-13, p + 1.46], [-25, p + 1.24], [-35, p + 1.2], [-37, p], [-35, p - 1.25], [-25, p - 1.46], [-14, p - 1.41], [-7, p - 1.31]];
  const east = [[6, p - 1.44], [13, p - 1.5], [20, p - 1.27], [26, p - 1.09], [28, p], [26, p + 1.25], [20, p + 1.36], [13, p + 1.5], [6, p + 1.44]];
  const back = [[-4.7, p - 2.3], [-3.6, p - 4.7], [0, p - 5.9], [3.55, p - 4.8], [4.8, p - 2.13]];
  const main = [[-1.51, -22], [-1.39, -15], [-1.53, -6], [-1.36, 1]];
  return {
    // The attendant with the tall canopy patrols the stone bridge, south of the low gate.
    guard: [[-1.32, 8.77], [-1.48, 10.85], [-1.28, 13.38], [0.12, 14.14], [1.59, 13.07], [1.58, 10.18], [1.16, 8.82], [0.08, 8.07], [-0.75, 8.15]],
    lady: [[-0.4, 7.8], [-0.27, 10.48], [0.08, 11.29], [0.73, 11.35], [1, 10.37], [0.73, 6], [0.59, 0.3], [0.67, -6], [0.51, -13], [-0.4, -16], [-0.89, -14], [-0.66, -8], [-0.58, 0.5]],
    attendant: [[0.57, 7.04], [0.74, 8.51], [1.34, 9.1], [1.88, 8.33], [1.94, 4.8], [1.83, -3], [1.27, -10], [1, -19], [0.7, p + 8.6], [2.55, p + 4.56], ...east.slice(1), [2.82, p + 3.58], [-0.44, p + 6.71], [-1.58, p + 8.6], [-1.41, -18], [-1.74, -7], [-0.61, 1.8]],
    scholar: [[1.25, -3], [1.24, -0.68], [0.45, 0.79], [-1, 0.48], [-1.51, -3], [-1.53, -12], [-1.42, -22], [-2, p + 6.41], [-3.19, p + 3.41], ...west, ...back, [5.4, p + 0.74], [3.32, p + 4.28], [1.65, p + 7], [1.68, -21], [1.58, -13]],
    bear: [[1.33, 9.83], [1.6, 11.21], [1.33, 12.83], [0.16, 14], [-1.48, 13.36], [-1.91, 10], [-1.93, 4.8], [-1.81, -2], [-1.23, -7.4], [0.18, -9.21], [1.54, -8.4], [1.88, -3.5], [1.91, 3.1], [1.8, 7]],
    maru: [[-0.09, 11.24], [-0.29, 12.34], [-0.85, 12.71], [-1.51, 11.93], [-0.54, 9.45], [-0.95, 6.3], [-1.6, 2.4], [-0.45, -3.1], [1, -7.2], [1.25, -13], [-1.51, -19], [-1.25, -25], [-3.7, p + 4.7], [-5.6, p], ...back, ...east, [3.55, p + 3.64], [1, p + 6.1], [0.65, -23], [1.38, -18], [0.42, -10], [-0.79, -5], [0.96, -0.68], [1.25, 5.61], [0.72, 10.16]],
    ink: [[-1.32, 9.7], [1.72, 10.43], [3.24, 9.46], [3.11, 7.35], [2.14, 5.85], [1.85, 3.1], [1.72, 0.1], [1.32, -8], [1.73, -18], [1.56, -24], [2.87, p + 4.51], ...east.slice().reverse(), ...back.slice().reverse(), ...west.slice().reverse(), [-3.62, p + 3.86], [-1.6, p + 8.44], ...main.slice(0, -1), [-1.89, 0.25], [-1.98, 3.2], [-2.29, 5.24], [-2.88, 7.78]],
    silver: [[1.53, 6.34], [0.19, 7.25], [-2.39, 7.32], [-3.41, 9.53], [-2.74, 12.17], [0.29, 12.9], [2.71, 11.63], [3.25, 9.65], [2.8, 7.7], [1.92, 4.76], [1.9, 2.7], [1.61, -0.11], [0.86, -6], [1.59, -11], [1.36, -17], [0.15, -19.6], [-1.38, -18.4], [-1.52, -12], [-1.1, -5], [-1.84, 0.6], [-2.05, 3.25], [-2.1, 5.69], [-0.25, 9.05], [2.47, 9.65], [3.11, 7.81]]
  };
}
function swimShade() {
  const e = document.createElement("canvas");
  e.width = e.height = 48;
  const c = e.getContext("2d"), g = c.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, "#0219368a");
  g.addColorStop(0.5, "#001c3c44");
  g.addColorStop(1, "#051b3700");
  c.fillStyle = g;
  c.fillRect(0, 0, 48, 48);
  const m = new T3.Mesh(new T3.PlaneGeometry(2.63, 4.77), new T3.MeshBasicMaterial({ map: new T3.CanvasTexture(e), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = -PI5 / 2;
  return m;
}
function createResidents(st, soft) {
  const scene = new T3.Scene(), p = st.plaza.z, lanes = routes(p), all = [], byId = /* @__PURE__ */ new Map();
  for (const path of [lanes.ink, lanes.silver]) for (const a of path) if (a[1] >= -24.5 && a[1] < 1) a[0] = limit(a[0], -1.1, 1.1);
  scene.fog = new T3.FogExp2("#76a6cf", 0.022);
  scene.add(new T3.HemisphereLight("#fff5e9", "#aac8ed", 1.36));
  const light = (c, l, x, y, z) => {
    let a = new T3.DirectionalLight(c, l);
    a.position.set(x, y, z);
    scene.add(a);
  };
  light("#ffe6c7", 1.69, 4, 6, 4);
  light("#cbe5ff", 1.86, -4, 3, -5);
  function citizen(id, speed, size) {
    const fish = id === "ink" || id === "silver", pet = id === "maru" || id === "bear", dance = id === "drummer";
    const k = fish ? makeShark(T3, id) : pet ? makePet(T3, id) : makeActor(id);
    const path = dance ? null : new T3.CatmullRomCurve3(lanes[id].map(([x, z]) => vec(x, 0, z)), true, "centripetal");
    if (path) path.arcLengthDivisions = 850;
    const o = { id, fish, pet, dance, speed, r: size, ...k, path, len: path?.getLength(), point: vec(), shift: vec(), target: vec(), next: vec(), last: -100, offset: all.length * 1.839 };
    if (fish) {
      o.shade = swimShade();
      scene.add(o.shade);
    }
    o.actor.name = id;
    scene.add(o.actor);
    byId.set(id, o);
    all.push(o);
  }
  citizen("guard", 0.7, 0.368);
  citizen("lady", 0.716, 0.434);
  citizen("attendant", 0.811, 0.42);
  citizen("scholar", 0.846, 0.343);
  citizen("drummer", 0.47, 0.586);
  citizen("bear", 0.906, 0.34);
  citizen("maru", 1.53, 0.254);
  citizen("ink", 2.14, 1.83);
  citizen("silver", 1.73, 1.69);
  byId.get("silver").speed = 2 * byId.get("ink").speed * byId.get("silver").len / byId.get("ink").len;
  const frustum = new T3.Frustum(), mat2 = new T3.Matrix4(), sph = new T3.Sphere();
  const floor = (x, z) => hypot(x, z - p) < 11.95 ? 0.021 : 8e-3;
  function advance(t, cam, dt) {
    if (t === 0) for (const o of all) {
      o.last = -100;
      o.shift.setScalar(0);
      o.prev = o.prevY = void 0;
    }
    for (const o of all) {
      const { point: v, id, path, offset } = o;
      o.distance = o.speed * (t + 0.35 * (sin6(t * 0.74 + offset) - sin6(offset)));
      o.velocity = o.speed * (1 + 0.259 * cos6(t * 0.74 + offset));
      if (o.dance) {
        const a = 0.47 * sin6(t * 0.31), spin = (t + 3.1) % 7.8, u = limit((spin - 4) / 1.76, 0, 1);
        v.set(4.19 * sin6(a), 0, p + 4.19 * cos6(a));
        o.yaw = a + TAU4 * u * u * (3 - 2 * u) + 0.32 * sin6(2.44 * t);
      } else {
        const f = o.distance / o.len;
        path.getPointAt(f % 1, v);
        path.getPointAt((f + 0.075 / o.len) % 1, o.next);
        o.yaw = atan2(o.next.x - v.x, o.next.z - v.z);
      }
      if (o.fish) {
        const alt = id === "ink" ? 3.37 + 0.32 * sin6(0.872 * t + 0.46) : 2.44 + 0.239 * cos6(1.21 * t);
        let g = limit((abs4(v.z - 3.2) - 1.85) / 3.32, 0, 1);
        g = g * g * (3 - 2 * g);
        const guard = all[0].point;
        const clearance = limit((6.3 - hypot(v.x - guard.x, v.z - guard.z)) / 3.1, 0, 1);
        const over = limit((v.z - 4.78) / 2.17, 0, 1);
        const climb = over * over * (3 - 2 * over) * clearance * clearance * (3 - 2 * clearance);
        v.y = max4(2.158 + (alt - 2.158) * g, 2.158 + (3.52 - 2.158) * climb);
      }
      o.target.set(0, 0, 0);
    }
    for (let i = 0; i < all.length; i++) {
      const a = all[i];
      if (a.fish) continue;
      for (let j = 0; j < i; j++) {
        const b = all[j], x = a.point.x - b.point.x, z = a.point.z - b.point.z, h = x * x + z * z, range = a.r + b.r + 0.135;
        if (h > range * range * 2.75) continue;
        const dx = sin6(a.yaw) - sin6(b.yaw), dz = cos6(a.yaw) - cos6(b.yaw), d = hypot(dx, dz);
        let nx = d > 0.32 ? dz / d : 1, nz = d > 0.32 ? -dx / d : 0;
        const side = x * nx + z * nz, along = x * nz - z * nx;
        if (side < 0) {
          nx = -nx;
          nz = -nz;
        }
        const f = max4(0, 1 - (along / (range * 1.58)) ** 2) * max4(0, range - abs4(side)) * 0.53;
        a.target.x += f * nx;
        a.target.z += f * nz;
        b.target.x -= f * nx;
        b.target.z -= f * nz;
      }
    }
    let moved = false;
    frustum.setFromProjectionMatrix(mat2.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const o of all) {
      const { id, actor: a, point: v, shift, fish, pet, dance } = o;
      if (!fish) {
        const dx = v.x - cam.position.x, dz = v.z - cam.position.z, d2 = hypot(dx, dz);
        if (d2 < 1.38) {
          const sx = cos6(o.yaw), sz = -sin6(o.yaw), dot = dx * sx + dz * sz;
          const f = (dot < 0 ? -1 : 1) * max4(0, 0.82 - abs4(dot)) * min4(1, (1.38 - d2) * 1.8);
          o.target.x += f * sx;
          o.target.z += f * sz;
        }
        shift.lerp(o.target, 1 - Math.exp(-6 * dt)).clampLength(0, 0.85);
        let x = v.x + shift.x, z = v.z + shift.z;
        if (z - p > 9) x = limit(x, -2.02, 2.02);
        if (abs4(x) > 10.5) z = limit(z, p - 2.14, p + 2.14);
        const rad = hypot(x, z - p);
        if (rad < 3.66) {
          x = x * 3.66 / rad;
          z = p + (z - p) * 3.66 / rad;
        }
        a.position.set(x, floor(x, z), z);
        a.rotation.y = o.yaw;
      } else {
        a.position.copy(v);
        const delta = atan2(sin6(o.yaw - (o.prev ?? o.yaw)), cos6(o.yaw - (o.prev ?? o.yaw)));
        const lift = v.y - (o.prevY ?? v.y);
        o.prev = o.yaw;
        o.prevY = v.y;
        o.bank = (o.bank || 0) * 0.8 - 0.2 * limit(delta / max4(dt, 0.014) * 0.23, -0.39, 0.39);
        o.pitch = (o.pitch || 0) * 0.79 - 0.21 * limit(lift / (max4(dt, 0.014) * o.velocity), -0.31, 0.31);
        a.rotation.set(o.pitch + 0.035 * sin6(t * 2), o.yaw, o.bank + 0.028 * cos6(t * 1.9), "YXZ");
        o.shade.position.set(v.x, floor(v.x, v.z) + 1e-3, v.z);
        o.shade.rotation.order = "YXZ";
        o.shade.rotation.y = o.yaw;
      }
      sph.center.copy(a.position);
      sph.center.y += fish ? 0 : pet ? 0.42 : 1.12;
      sph.radius = fish ? 2.04 : pet ? 0.92 : 1.64;
      const d = cam.position.distanceTo(sph.center);
      const show = d < (soft ? 22 : 33) && d > (fish ? 0.52 : pet ? 0.12 : 0.34) && frustum.intersectsSphere(sph);
      if (show !== a.visible) moved = true;
      a.visible = show;
      if (fish) o.shade.visible = show;
      if (!show) continue;
      moved = true;
      if (t - o.last < (d > 14 ? 0.133 : d > 7 ? 0.066 : 0.026)) continue;
      o.last = t;
      if (fish || pet) o.move(t + o.offset, o.velocity);
      else if (dance) o.move(t + 1.2, 4.89 * t + 0.49, 0.153);
      else {
        const stride = id === "guard" || id === "scholar" ? 0.231 : 0.194;
        o.move(t + o.offset, o.distance * PI5 / (2 * stride * a.scale.x) + o.offset, stride);
      }
    }
    return moved;
  }
  function meet(id, cam, constrain) {
    const o = byId.get(id);
    if (!o) return;
    const q = o.actor.position;
    const range = (o.fish ? 4.44 : o.pet ? id === "maru" ? 1.38 : 1.93 : id === "guard" ? 3.21 : 2.35) * max4(0.94, min4(1.38, 0.53 / cam.aspect));
    const targetY = q.y + (o.fish ? 0 : o.pet ? id === "maru" ? 0.32 : 0.49 : id === "guard" ? 1.292 : 1.018);
    let best = null, cost = 1e6;
    for (const off of [0, 0.37, -0.37, 0.81, -0.81, 1.26, -1.26, 1.58, -1.58, 2, -2, 2.65, -2.65, PI5]) {
      const yaw = o.yaw + off, eye = vec(q.x + range * sin6(yaw), 0, q.z + range * cos6(yaw));
      constrain(eye, st);
      const d = hypot(eye.x - q.x, eye.z - q.z);
      let penalty = abs4(d - range) * 3 + abs4(abs4(off) - (o.fish ? 1.17 : 0.3));
      for (const other of all) {
        if (other === o || other.fish || other.pet && !o.pet) continue;
        const v = other.actor.position;
        const u = ((v.x - q.x) * (eye.x - q.x) + (v.z - q.z) * (eye.z - q.z)) / max4(0.02, d * d);
        if (u > 0.03 && u < 1.12 && hypot(v.x - q.x - u * (eye.x - q.x), v.z - q.z - u * (eye.z - q.z)) < other.r + 0.28) penalty += 3;
      }
      for (const b of st.blocks) {
        const u = limit(((b.x - q.x) * (eye.x - q.x) + (b.z - q.z) * (eye.z - q.z)) / max4(0.02, d * d), 0, 1);
        if (hypot(b.x - q.x - u * (eye.x - q.x), b.z - q.z - u * (eye.z - q.z)) < b.r + 0.13) penalty += 7;
      }
      if (penalty < cost) {
        cost = penalty;
        best = { doorW: eye, yaw: atan2(eye.x - q.x, eye.z - q.z), pitch: atan2(targetY - 1.66, d) };
      }
    }
    return best;
  }
  function dispose() {
    const materials = /* @__PURE__ */ new Set();
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) materials.add(o.material);
    });
    for (const m of materials) {
      m.map?.dispose();
      m.alphaMap?.dispose();
      m.dispose();
    }
  }
  return { advance, meet, scene, dispose };
}
export {
  createResidents
};
