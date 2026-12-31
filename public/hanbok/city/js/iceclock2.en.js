// web/public/hanbok/city/study/town.en.js?v=winter27a
import * as THREE4 from "../vendor/three.module.min.js";
import { makeMats, flagTex, grainTex, glowTex } from "./kit.js?v=frost1";
import { makeShared } from "./buildings.js?v=frost1";

// web/public/hanbok/city/study/pines.js
var cache = /* @__PURE__ */ new WeakMap();
var { sin, cos, PI, pow, max, min } = Math;
var TAU = 2 * PI;
function seeded(seed) {
  let k = seed | 0;
  return () => {
    k = Math.imul(1664525, k) + 1013904223 | 0;
    return (k >>> 0) / 4294967296;
  };
}
function atlas(T5) {
  const r = seeded(7391), sheet = document.createElement("canvas");
  sheet.width = 1024;
  sheet.height = 512;
  const c = sheet.getContext("2d");
  c.lineCap = "round";
  c.lineJoin = "round";
  const line = (x, y, a, b, w, color) => {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.stroke();
  };
  function spray(x, y, a, b, dark) {
    const dx = a - x, dy = b - y, n = Math.hypot(dx, dy), px = -dy / n, py = dx / n;
    const palette = dark ? ["#0d2529", "#112f2e", "#133a37", "#23433e"] : ["#23504c", "#39645b", "#3a6966", "#5c7b72"];
    line(x, y, a, b, dark ? 6 : 3.8, palette[0]);
    for (let j = 0; j < 30; j++) {
      const t = 0.04 + 0.92 * r(), k = j % 2 ? 1 : -1;
      const len = (0.34 + 0.66 * sin(t * 2.8)) * (5 + 10 * r()), u = 0.04 + 0.105 * r();
      const X = x + t * dx, Y = y + t * dy;
      line(X, Y, X + dx * u + k * px * len, Y + dy * u + k * py * len, 1.12 + r() * 1.6, palette[r() * 4 | 0]);
    }
  }
  function snow(x, y, length, h, tilt) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    const n = max(9, Math.round(length / 3)), bottom = [], top = [];
    for (let j = 0; j <= n; j++) {
      const u = j / n, w = pow(max(0, sin(PI * u)), 0.47);
      const k = sin(16 * u + length) * 0.1 + sin(37 * u) * 0.05 + r() * 0.18;
      bottom.push([length * u, h * w * (0.17 + 0.11 * r() - 0.8 * k)]);
      top.push([length * u, -h * w * (0.69 + k)]);
    }
    const col2 = c.createLinearGradient(0, -h, 0, h * 0.18);
    col2.addColorStop(0, "#f8fdff");
    col2.addColorStop(0.38, "#d4e6ef");
    col2.addColorStop(0.7, "#aec9d8");
    col2.addColorStop(1, "#6e92a8");
    c.beginPath();
    c.moveTo(0, 0);
    for (const p of top) c.lineTo(...p);
    for (let j = n; j >= 0; j--) c.lineTo(...bottom[j]);
    c.closePath();
    c.fillStyle = col2;
    c.fill();
    c.lineWidth = 1.5;
    c.strokeStyle = "#fbffffac";
    c.beginPath();
    for (const p of top) c.lineTo(...p);
    c.stroke();
    c.restore();
  }
  for (let patch = 0; patch < 4; patch++) {
    const overhead = patch > 1, heavy = patch % 2 === 1;
    c.save();
    c.translate((patch & 1) * 512, (patch >> 1) * 256);
    c.beginPath();
    c.rect(3, 3, 506, 250);
    c.clip();
    const rise = (x) => overhead ? 128 + 5 * sin(x * 0.026 + patch) : 111 + 27 * sin(PI * x / 500) + 6 * sin(x * 0.023);
    for (let j = 0; j < 21; j++) {
      const x = 11 + j * 22;
      line(x, rise(x), x + 23, rise(x + 23), 14 - j * 0.51, "#473e37");
    }
    const caps = [];
    for (let i = 0; i < 42; i++) {
      const f = i / 42, k = overhead ? i % 2 ? -1 : 1 : r() < 0.73 ? 1 : -1;
      const x = 12 + 403 * f, y = rise(x), outer = pow(1 - f, 0.65);
      const dx = 46 + (42 + 31 * r()) * outer;
      const dy = k * (7 + (54 + 34 * r()) * outer) * (overhead ? 1 : k > 0 ? 0.95 : 0.65);
      const ax = x + dx, ay = y + dy;
      line(x, y, ax, ay, 5.8 - 3 * f, "#233a31");
      for (let j = 0; j < 9; j++) {
        const t = j * 0.092, s = j % 2 ? 1 : -1;
        const X = x + dx * t, Y = y + dy * t;
        spray(X, Y, X + dx * (0.23 + r() * 0.13), Y + dy * 0.25 + s * (5 + r() * 14), j < 4 || r() < 0.37);
      }
      spray(x + dx * 0.66, y + dy * 0.66, ax, ay, false);
      if (r() < (heavy ? 0.9 : 0.56)) caps.push([x + dx * 0.19, y + 0.19 * dy - (overhead ? 0 : 13), Math.hypot(dx, dy) * (0.52 + 0.34 * r()), (heavy ? 15 : 11) + (heavy ? 24 : 16) * outer * r(), Math.atan2(dy, dx) * 0.91]);
    }
    for (let i = 0; i < 20; i++) {
      const x = 8 + 22 * i;
      spray(x, rise(x), x + 49, rise(x + 49) + r() * 15 - 8, i % 3 === 0);
    }
    for (const p of caps) snow(...p);
    for (let i = 0; i < 19; i++) {
      const x = 9 + i * 21 + r() * 9;
      if (!heavy && r() < 0.23) continue;
      snow(x, rise(x) - (overhead ? 0 : 21) - r() * 10, 33 + r() * 37, (heavy ? 24 : 16) + r() * 23, -0.14 + r() * 0.24);
    }
    for (let i = 0; i < 210; i++) {
      const x = 19 + r() * 436, y = rise(x) - r() * 58 + 24;
      if (i % 6 === 0) line(x, y, x + 3 + r() * 8, y + 3 + r() * 10, 1.35, "#20423ceb");
      else {
        c.fillStyle = r() < 0.5 ? "#f8ffffa0" : "#31596d49";
        c.fillRect(x, y, 1.1 + r() * 2, 1 + r() * 1.4);
      }
    }
    c.restore();
  }
  const tex = new T5.CanvasTexture(sheet);
  tex.colorSpace = T5.SRGBColorSpace;
  tex.anisotropy = 4;
  const needles = new T5.MeshLambertMaterial({
    map: tex,
    emissiveMap: tex,
    emissive: "#b1d3f0",
    emissiveIntensity: 0.245,
    vertexColors: true,
    alphaTest: 0.37,
    side: T5.DoubleSide
  });
  const contact = document.createElement("canvas");
  contact.width = contact.height = 96;
  const cx = contact.getContext("2d"), gradient = cx.createRadialGradient(48, 48, 0, 48, 48, 48);
  gradient.addColorStop(0, "#05141ffe");
  gradient.addColorStop(0.38, "#09263592");
  gradient.addColorStop(1, "#0f263900");
  cx.fillStyle = gradient;
  cx.fillRect(0, 0, 96, 96);
  const shade3 = new T5.MeshBasicMaterial({
    map: new T5.CanvasTexture(contact),
    transparent: true,
    opacity: 0.51,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    toneMapped: false
  });
  shade3.userData.noShadow = true;
  return { needles, shade: shade3 };
}
function spruce(T5, B, M, x, y, z, height, spread, near) {
  if (!cache.has(M)) cache.set(M, atlas(T5));
  const { needles, shade: shade3 } = cache.get(M);
  const r = seeded((x * 97163 | 0) ^ (z * 71123 | 0) ^ 74065);
  const bark = M.wood("#5f4538"), star = M.glow("#ffdc94", 2.6);
  const positions = [], normals = [], uv = [], colors = [];
  const phase = r() * TAU, bias = r() * 0.14 + 0.46;
  const base = near ? 0.82 + r() * 0.23 : height * (0.11 + r() * 0.06);
  const rings = near ? 17 : Math.abs(x) > 16 || z < -39 ? 8 : 13;
  const bendX = (r() - 0.5) * 0.092, bendZ = (r() - 0.5) * 0.093;
  const slope = near ? 0.083 : height * 0.015;
  B.cyl(bark, 0.021, slope, height * 0.977, x, y, z, 9);
  function leaf(v, n, patch, u, w, b) {
    positions.push(...v);
    normals.push(...n);
    uv.push(((patch & 1) + (u * 0.984 + 8e-3)) * 0.5, 1 - ((patch >> 1) + (0.013 + 0.974 * w)) * 0.5);
    colors.push(b * 0.94, b * 0.98, b);
  }
  for (let k = 0; k < rings; k++) {
    const f = 1 - pow(1 - k / (rings - 1), 1.21), h = base + (height - base) * (0.09 + 0.865 * f);
    const count = near ? Math.round(8.6 - 2.1 * f + r() * 1.4) : Math.round(6.6 - 1.4 * f + r());
    const radius = spread * (0.098 + 0.88 * pow(1 - f, 0.695)) * (0.915 + 0.095 * r());
    const rot = phase + 2.41 * k + r() * 0.54;
    for (let j = 0; j < count; j++) {
      let point = function(u, across, up) {
        const off = across + sweep * u * u;
        return [
          bendX * f * f + ax * u * L + az * off,
          Y - u * drop - curve * sin(u * PI) + up + cant * across,
          bendZ * f * f + az * u * L - ax * off
        ];
      };
      const a = rot + (j + 0.46 * r()) * TAU / count, ax = sin(a), az = cos(a);
      const L = radius * (0.79 + 0.25 * r()), wide = L * (0.6 + 0.26 * r());
      const Y = h + (r() - 0.5) * height * 0.048;
      const drop = L * (0.16 + 0.29 * r()) * (1 - f) - f * f * height * (0.016 + r() * 0.032);
      const curve = L * (0.044 + r() * 0.098), sweep = (r() - 0.5) * 0.32 * L;
      const side = r() > 0.52 ? 1 : -1, cant = r() * 0.39 - 0.19;
      const bright = (0.76 + r() * 0.22) * (0.86 + 0.14 * f);
      const heavy = r() < bias + 0.17 * f;
      for (let plane = 0; plane < 2; plane++) {
        const patch = plane * 2 + (plane ? Number(heavy) : Number(r() < 0.67 && heavy));
        const span = plane ? wide : min(L * 0.66 + height * (0.012 + 0.026 * f), 0.17 * height);
        const nx = plane ? ax * 0.27 : az * side, nz = plane ? az * 0.27 : -ax * side;
        const n = new T5.Vector3(nx, plane ? 0.96 : 0.42, nz).normalize().toArray();
        const sections = near && f < 0.62 ? 2 : 1;
        for (let m = 0; m < sections; m++) {
          for (const [corner, w] of [[0, 0], [0, 1], [1, 0], [1, 0], [0, 1], [1, 1]]) {
            const u = (m + corner) / sections, dd = (0.5 - w) * span;
            const v = plane ? point(u, dd, 0) : point(u, dd * 0.13, dd);
            leaf(v, n, patch, u, w, bright * (0.69 + 0.37 * u));
          }
        }
      }
      if (near && j % 3 === 0 && k < rings - 3 && r() < 0.18) {
        const p = point(0.78 + 0.1 * r(), 0, -0.081 * L);
        B.sph(star, 0.018 + 9e-3 * r(), x + p[0], y + p[1], z + p[2], { seg: 5, rings: 3 });
      }
    }
  }
  const geometry = new T5.BufferGeometry();
  for (const [name, list, size] of [["position", positions, 3], ["normal", normals, 3], ["uv", uv, 2], ["color", colors, 3]])
    geometry.setAttribute(name, new T5.Float32BufferAttribute(list, size));
  B.push(needles, geometry, x, y, z);
  if (near) {
    B.sheet(shade3, 2.02, 2.08, x, y + 0.031, z);
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4, L = r() * 0.29, rad = 0.26 + r() * 0.21;
      B.sph(
        M.snow,
        rad,
        x + L * sin(a),
        y - 0.028,
        z + L * cos(a),
        { sx: 0.79 + r() * 0.37, sy: 0.19 + r() * 0.18, sz: 0.75 + r() * 0.46, seg: 8, rings: 4 }
      );
    }
  }
}
function streetPine(T5, B, G, M, blocks, x, z, y = 0) {
  const r = seeded((x * 4093 | 0) ^ (z * 172661 | 0));
  spruce(T5, B, M, x, y, z, 4.36 + r() * 0.57, 0.99 + r() * 0.07, true);
  blocks.push({ x, z, r: 0.32 });
}
function gatePine(T5, B, M, x, z, r, { h = 6.8, crown = 2.4, y = 0 } = {}) {
  const count = 6 + (r() * 3 | 0);
  for (let i = 0; i < 2 + count * 6; i++) r();
  spruce(T5, B, M, x, y, z, h, crown * 1.04, false);
}

// web/public/hanbok/city/study/glacier.js
import * as T from "../vendor/three.module.min.js";
import { canvas, canvasTex, rng } from "./kit.js?v=frost1";
function lightField() {
  const c = canvas(768, 512, (g2, w, h) => {
    g2.fillStyle = "black";
    g2.fillRect(0, 0, w, h);
  });
  const g = c.getContext("2d");
  g.globalCompositeOperation = "lighter";
  const stamp = (x, z, w, h, strength, channel) => {
    g.save();
    g.translate(384 + 8 * x, 8 * (z + 48));
    g.scale(8 * w, 8 * h);
    const mask = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [k, lum] of [[0, 1], [0.14, 0.81], [0.37, 0.39], [0.62, 0.11], [1, 0]]) {
      const v = Math.min(1, strength * lum);
      mask.addColorStop(k, "rgba(" + channel + "," + v + ")");
    }
    g.fillStyle = mask;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  };
  const tex = canvasTex(c, { srgb: false, aniso: 2 });
  tex.flipY = false;
  function finish(st, win) {
    for (const [x, y, z, r] of st.halos) {
      if (Math.abs(x) > 47 || y > 4.6 || r < 1) continue;
      const w = y > 1.2 ? 2.9 : 1.68;
      stamp(x, z, w, w + 0.4, 0.51, "255,0,0");
      stamp(x, z, 0.49, 0.84, 1, "0,0,255");
    }
    for (const { x, y, z, w } of win) {
      if (y > 3.4) continue;
      const xx = Math.sign(x) * 4.76;
      stamp(xx, z, 4.8, w + 2.4, 0.85, "255,0,0");
      stamp(xx, z, 0.83, w * 0.63 + 0.71, 0.86, "0,0,255");
    }
    for (const s of st.sites.slice(0, 6)) {
      for (const x of [-1, 1]) stamp(s.group.position.x, s.group.position.z + x * s.w * 0.5, 1.77, 1.33, 0.73, "0,255,0");
    }
    const p = st.plaza.z;
    stamp(0, p, 7.1, 7.1, 1, "0,255,0");
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6;
      stamp(Math.sin(a) * 2.51, p + Math.cos(a) * 2.51, 0.72, 0.72, 0.89, "0,0,255");
    }
    tex.needsUpdate = true;
  }
  return { tex, finish };
}
// Fine fractures, trapped air and wind-polished snow; one repeatable detail atlas.
function iceClockDetail(lite) {
  const size=lite?512:1024, r=rng(818429), c=canvas(size,size,(g,w,h)=>{
    g.fillStyle="#000"; g.fillRect(0,0,w,h);
    g.globalCompositeOperation="lighter"; g.lineCap="round"; g.lineJoin="round";
    function wrapDraw(fn){for(const dx of [-w,0,w])for(const dy of [-h,0,h]){g.save();g.translate(dx,dy);fn();g.restore();}}
    function vein(x,y,a,steps,scale,depth){
      const pts=[[x,y]]; let angle=a;
      for(let q=0;q<steps;q++){angle+=(r()-.5)*.76;const l=scale*(.45+r()*.8);x+=Math.cos(angle)*l;y+=Math.sin(angle)*l;pts.push([x,y]);}
      const opacity=(depth? .22:.47)+r()*.23;
      wrapDraw(()=>{g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);
        g.strokeStyle="rgba(255,0,0,"+(opacity*.19)+")";g.lineWidth=w*(depth?.004:.011);g.stroke();
        g.strokeStyle="rgba(255,0,0,"+opacity+")";g.lineWidth=w*(depth?.0013:.0026);g.stroke();});
      if(!depth)for(let q=2;q<pts.length-1;q+=2){if(r()>.67)continue;let p=pts[q];vein(p[0],p[1],angle+(r()>.5?1:-1)*(0.55+r()*1.2),3+(r()*4|0),scale*.56,1);}
    }
    for(let k=0;k<12;k++)vein(r()*w,r()*h,r()*Math.PI*2,7+(r()*8|0),w*(.022+r()*.022),0);
    // Air pockets appear in irregular seams, never as identically spaced dots.
    for(let a=0;a<22;a++){
      const cx=r()*w,cy=r()*h,rx=w*(.02+r()*.085),ry=h*(.015+r()*.13);
      for(let b=0;b<26;b++){
        const t=r()*Math.PI*2,d=Math.sqrt(r()),x=cx+Math.cos(t)*d*rx,y=cy+Math.sin(t)*d*ry,rad=w*(.0007+r()**3*.0052);
        wrapDraw(()=>{g.beginPath();g.ellipse(x,y,rad,rad*(.7+r()*.7),0,0,Math.PI*2);g.strokeStyle="rgba(0,255,0,"+(.18+r()*.38)+")";g.lineWidth=Math.max(.65,w*.0009);g.stroke();g.fillStyle="rgba(0,255,0,.12)";g.fill();});
      }
    }
    // Very fine compacted snow grain, with a few larger granules.
    for(let b=0;b<(lite?3600:10000);b++){const x=r()*w,y=r()*h,rad=w*(.0005+r()**4*.002);
      g.fillStyle="rgba(0,0,255,"+(.05+r()*.38)+")";g.fillRect(x,y,rad,rad);}
  });
  return canvasTex(c,{srgb:false,repeat:true,aniso:4});
}
function shader(m, key, frag, lighting, lightTex, detailTex) {
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (s) => {
    if (lightTex) s.uniforms.localLight = { value: lightTex };
    if (detailTex) s.uniforms.iceDetail = { value: detailTex };
    s.vertexShader = "varying vec3 vPlace;\n" + s.vertexShader.replace(
      "#include <project_vertex>",
      "vPlace=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>"
    );
    s.fragmentShader = "varying vec3 vPlace;\nuniform sampler2D localLight;\nuniform sampler2D iceDetail;\n" + s.fragmentShader.replace("#include <map_fragment>", frag).replace("#include <opaque_fragment>", lighting + "\n#include <opaque_fragment>");
  };
  return m;
}
var glacierSurface = `
  vec3 eye=normalize(cameraPosition-vPlace);
  vec2 parallax=vec2(eye.z*.021+eye.x*.028,eye.y*.035);
  vec2 uvIce=vMapUv*.63 + .004*vec2(sin(vPlace.y*3.2+vPlace.x+vPlace.z),cos(vPlace.x*2.7+vPlace.z*2.4));
  vec3 topIce=texture2D(map,uvIce).rgb;
  vec3 coreIce=texture2D(map,mat2(.82,.57,-.57,.82)*uvIce*1.63+parallax+.39).rgb;
  vec2 seam=min(fract(uvIce),1.-fract(uvIce));
  float cloud=mix(.16,.82,1.-smoothstep(.0,.069,min(seam.x,seam.y)));
  vec3 frost=mix(topIce,coreIce,cloud);
  float white=smoothstep(.29,.85,frost.g);
  float nearGround=1.-smoothstep(.0,.43,vPlace.y+frost.g*.45-.09);
  float gray=dot(frost,vec3(.299,.587,.114));
  float veins=1.-smoothstep(.09,.24,abs(topIce.g-coreIce.g));
  float gleam=smoothstep(.40,.76,gray);
  vec3 opal=mix(vec3(.28,.38,.47),vec3(.72,.80,.86),smoothstep(.08,.76,gray));
  opal=mix(opal,vec3(.83,.89,.94),veins*.16+gleam*.14);
  vec3 details=texture2D(iceDetail,uvIce*1.12).rgb;
  vec3 buried=texture2D(iceDetail,uvIce*.81+parallax*1.42+.27).rgb;
  float frostVein=clamp(details.r*.79+buried.r*.32,0.,1.);
  float trapped=clamp(buried.g*.93+details.g*.28,0.,1.);
  // Blue-grey optical depth with pale fracture walls and subdued surface frost.
  opal=mix(opal,vec3(.20,.32,.43), (1.-gleam)*.13);
  opal=mix(opal,vec3(.86,.92,.96),frostVein*.68+trapped*.24);
  diffuseColor.rgb*=mix(opal,vec3(.70,.80,.87),nearGround*.51);
`;
var glacierLight = `
  float edge=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
  float ember=texture2D(localLight,vec2(.5+vPlace.x/96.,(vPlace.z+48.)/64.)).r;
  outgoingLight+=vec3(.15,.22,.29)*coreIce.g*(.22+.54*edge);
  outgoingLight+=vec3(.50,.65,.76)*edge*.25+vec3(.68,.78,.84)*white*.19;
  outgoingLight+=vec3(.65,.78,.88)*(frostVein*.24+trapped*.13)*(0.55+edge*.45);
  outgoingLight+=vec3(1.,.70,.38)*ember*(.092+.30*frost.g)*max(0.,1.-abs(vPlace.y-1.8)*.37);
`;
var roadFrag = `
  vec2 xz=vPlace.xz;
  vec2 q=vMapUv;
  q+=.012*vec2(sin(.8*xz.x+1.24*xz.y),sin(1.6*xz.x+.93*xz.y));
  vec3 stone=texture2D(map,q).rgb;
  float grit=texture2D(map,q.yx*.36+.38).g;
  float e=stone.g;
  float film=smoothstep(.16,.52,grit*.72+e*.43+.086*sin(xz.y*1.61+xz.x*.59));
  float joint=1.-smoothstep(.077,.28,e);
  float rolled=smoothstep(1.49,2.79,abs(xz.x)+.82*(grit-.27)+.12*sin(xz.y*2.77)) * smoothstep(-26.,-23.,xz.y)*(1.-smoothstep(9.,14.,abs(xz.x)));
  vec3 powder=vec3(.70,.78,.84);
  float glaze=clamp(.09+.12*film+joint*(.19+.22*film)+rolled*(.33+.39*film),0.,.96);
  vec3 groundDetail=texture2D(iceDetail,xz*.46).rgb;
  float thinCracks=groundDetail.r*(.32+.68*film);
  float snowGrain=groundDetail.b;
  diffuseColor.rgb=mix(stone*diffuseColor.rgb,powder,glaze*.62);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.85,.91),thinCracks*.26+snowGrain*glaze*.32);
`;
var roadLight = `
  vec2 at=vec2(.5,(48./64.))+xz/vec2(96.,64.);
  vec3 incident=texture2D(localLight,at).rgb;
  vec3 reflected=texture2D(localLight,at+(xz-cameraPosition.xz)*(.70+.16*(grit-.37)+.16*(e-.4))/vec2(96.,64.)).rgb;
  vec3 low=vec3(1.,.72,.40);
  float f=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
  vec3 bounce=mix(low,vec3(.38,.56,.70),smoothstep(.06,.40,reflected.g));
  outgoingLight=mix(outgoingLight,vec3(.33,.43,.53),.065*film);
  outgoingLight+=incident.r*low*(.094+.41*e)+incident.g*vec3(.09,.15,.20);
  outgoingLight+=bounce*reflected.b*(.25+1.5*film+e*.55)*(.14+1.21*f*f);
  outgoingLight+=vec3(.07,.12,.16)*film*f;
  outgoingLight+=vec3(.48,.59,.68)*thinCracks*.14;
`;
function iceDistrict(M, S, tex, lite) {
  const light = lightField(), fine=iceClockDetail(lite), materials = /* @__PURE__ */ new Map(), win = [], P = { ...M }, R = { ...S, M: P };
  P.frozen = (tint) => {
    if (materials.has(tint)) return materials.get(tint);
    const m = new T.MeshStandardMaterial({
      map: tex,
      bumpMap: lite ? null : tex,
      bumpScale: 0.014,
      color: new T.Color(tint).lerp(new T.Color("#ecf1f4"), 0.86),
      roughness: 0.19,
      metalness: 0.085,
      emissive: "#bed0df",
      emissiveMap: tex,
      emissiveIntensity: lite ? 0.28 : 0.13,
      envMapIntensity: 1.04
    });
    shader(m, "iceclock-detail-ice", glacierSurface, glacierLight, light.tex, fine);
    materials.set(tint, m);
    return m;
  };
  P.ice = new T.MeshStandardMaterial({ color: "#e0e8ee", map: tex, roughness: 0.175, metalness: 0.09, emissiveMap: tex, emissive: "#c0d4e2", emissiveIntensity: 0.36, envMapIntensity: 1.46 });
  P.ice.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `
    float rim=1.-abs(dot(normalize(vViewPosition),normal));
    outgoingLight+=vec3(.21,.35,.44)*(.23+.64*rim*rim);
    #include <opaque_fragment>`);
  };
  P.snow = M.snow.clone();
  P.snow.color.set("#ebf6ff");
  P.snow.emissiveIntensity = 0.105;
  P.snow.roughness = 0.89;
  shader(P.snow,"iceclock-detail-snow",`
    vec2 snowUv=vPlace.xz*.83+vec2(vPlace.y*.19,vPlace.y*.11);
    float snowFine=texture2D(iceDetail,snowUv).b;
    float snowCoarse=texture2D(iceDetail,snowUv*.38+.41).b;
    diffuseColor.rgb*=.975+snowFine*.20-snowCoarse*.15;
  `,`
    float snowRim=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
    outgoingLight+=vec3(.42,.51,.60)*snowFine*.075*(.25+snowRim);
  `,light.tex,fine);
  for (const name of ["cobble", "cobblePlaza", "flag", "flagPlaza"]) {
    const m = P[name] = M[name].clone(), path = name.startsWith("cobble");
    m.color.set(path ? "#b5bec8" : "#d0d7de");
    m.emissive.set("#8b9aa8");
    m.emissiveIntensity = path ? 0.17 : 0.23;
    m.roughness = path ? 0.235 : 0.48;
    m.envMapIntensity = path ? 1.16 : 0.87;
    if (path) m.normalScale.set(0.51, 0.51);
    if (!path) {
      m.map = M.cobble.map;
      m.normalMap = M.cobble.normalMap;
      m.normalScale.set(0.25, 0.25);
    }
    shader(m, "iceclock-detail-road", roadFrag, roadLight, light.tex, fine);
  }
  const remap = /* @__PURE__ */ new Map();
  const lamp2 = (m, a) => {
    if (remap.has(m)) return remap.get(m);
    const out = m.clone();
    out.emissive.set("#ffe2b2");
    out.emissiveIntensity = a;
    out.color.set("#b6a393");
    remap.set(m, out);
    return out;
  };
  R.pane = (r, lit) => lamp2(S.pane(r, lit), lit ? 2.35 : 0.95);
  R.room = (r) => lamp2(S.room(r), 1.85);
  R.shell = (tone, i) => lamp2(S.shell(tone, i), 1.24);
  R.glass = M.glass("#85b5c5", 0.13);
  P.glow = (c, i = 2.4) => M.glow(c, i * (c.startsWith("#ff") ? 1.38 : 1));
  P.pool = (color, o) => M.pool(color, o * 0.82);
  const reflection = M.pool("#e9c8a3", 0.22);
  function spill(B, site) {
    const p = site.group.position, k = Math.sign(p.x);
    site.group.traverse((o) => {
      if (!o.isMesh || !o.material.map || ![...remap.values()].includes(o.material)) return;
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i += 6) {
        let x0 = 100, x1 = -100, y0 = 100, y1 = -100;
        for (let n = i; n < i + 6; n++) {
          x0 = Math.min(x0, a.getX(n));
          x1 = Math.max(x1, a.getX(n));
          y0 = Math.min(y0, a.getY(n));
          y1 = Math.max(y1, a.getY(n));
        }
        const z = p.z + k * (x0 + x1) * 0.5, y = (y0 + y1) * 0.5, w = x1 - x0;
        if (w < 0.37) continue;
        win.push({ x: p.x, y, z, w });
        if (y < 1 || w > 4.8) continue;
        B.panel(reflection, w + 2.6, y1 - y0 + 2.45, p.x - k * 0.055, y0 - 1.23, z, { ry: -k * Math.PI * 0.5 });
      }
    });
  }
  return { M: P, S: R, spill, finish: (st) => light.finish(st, win) };
}

// web/public/hanbok/city/study/street.en.js?v=frost1
import * as THREE from "../vendor/three.module.min.js";
import { Batch, rng as rng2, canvas as canvas2, canvasTex as canvasTex2, tree, leafBall, flowers, pool, fontCSS, spaced } from "./kit.js?v=frost1";
import { buildProject, styleOf, seedOf, nominalWidth } from "./buildings.js?v=frost1";
var HW = 5.2;
var DEPTH = 8;
var APRON = 18;
var PLAZA_R = 12;
function planStreet(projects) {
  const sides = [[], []];
  projects.forEach((p, i) => {
    const style = styleOf(p, i);
    sides[i % 2].push({ p, i, style, w: nominalWidth(style, seedOf(p)) });
  });
  const sum = (a) => a.reduce((s, k) => s + k.w, 0), len = Math.max(sum(sides[0]), sum(sides[1]), 9), gardens = [];
  sides.forEach((arr, s) => {
    let gap = len - sum(arr);
    if (arr.length && gap > 0.01 && gap <= arr.length * 0.9) {
      arr.forEach((k) => k.w += gap / arr.length);
      gap = 0;
    }
    let acc = 0;
    for (const k of arr) {
      k.side = s;
      k.z0 = -acc;
      k.z = -(acc + k.w / 2);
      acc += k.w;
    }
    if (gap > 0.01) gardens.push({ side: s, z0: -acc, z1: -len });
  });
  return { lots: [...sides[0], ...sides[1]].sort((a, b) => a.i - b.i), gardens, len, plaza: { x: 0, z: -len - PLAZA_R + 1.5, r: PLAZA_R } };
}
function hedge(B, M, w, h, d, x, y, z, r, ry = 0) {
  const long = Math.max(w, d), along = w >= d, core = new THREE.BoxGeometry(along ? w - 0.3 : w * 0.6, h * 0.78, along ? d * 0.6 : d - 0.3).toNonIndexed(), cc = new Float32Array(core.attributes.position.count * 3), c = new THREE.Color().setHSL(0.3, 0.4, 0.07);
  for (let k = 0; k < cc.length; k += 3) {
    cc[k] = c.r;
    cc[k + 1] = c.g;
    cc[k + 2] = c.b;
  }
  core.setAttribute("color", new THREE.BufferAttribute(cc, 3));
  B.push(M.leaf(), core, x, y + h * 0.39, z, 0, ry, 0);
  const n = Math.max(2, Math.round(long / (h * 0.5))), cs = Math.cos(ry), sn = Math.sin(ry), rad = Math.min(w, d) * 0.62;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5, lx = along ? t * (w - rad) : (r() - 0.5) * 0.1, lz = along ? (r() - 0.5) * 0.1 : t * (d - rad);
    B.push(M.leaf(), leafBall(rad * (0.92 + r() * 0.2), r, { hue: 0.3, detail: 1, squash: h / (rad * 2) * 0.98, sat: 0.44, light: 0.13 }), x + lx * cs + lz * sn, y + h * 0.52, z - lx * sn + lz * cs, 0, r() * 6.28, 0);
  }
}
function lamp(B, M, halos, blocks, x, z, { h = 3.7, glowC = "#ffd59a" } = {}) {
  B.cyl(M.dark, 0.1, 0.15, 0.5, x, 0, z, 10);
  B.cyl(M.dark, 0.05, 0.06, h - 0.5, x, 0.5, z, 8);
  B.cyl(M.dark, 0.09, 0.05, 0.1, x, h, z, 8);
  B.box(M.glow(glowC, 3.4), 0.26, 0.36, 0.26, x, h + 0.1, z);
  B.cyl(M.dark, 0.02, 0.24, 0.16, x, h + 0.46, z, 4, { ry: Math.PI / 4 });
  B.sph(M.dark, 0.04, x, h + 0.65, z, { seg: 6, rings: 4 });
  for (const k of [-1, 1]) B.box(M.dark, 0.02, 0.38, 0.02, x + k * 0.13, h + 0.09, z + k * 0.13);
  for (const k of [-1, 1]) B.box(M.dark, 0.02, 0.38, 0.02, x - k * 0.13, h + 0.09, z + k * 0.13);
  B.cyl(M.snow, 0.044, 0.225, 0.155, x, h + 0.505, z, 4, { ry: Math.PI / 4 });
  halos.push([x, h + 0.28, z, 2.6]);
  pool(B, M, x, z, 3.4, 3.4, "#ffb060", 0.42);
  blocks.push({ x, z, r: 0.28 });
}
function bench(B, M, blocks, x, z, ry) {
  const g = new Batch(), wood = M.wood("#a9825a");
  for (let i = 0; i < 4; i++) g.box(wood, 1.7, 0.04, 0.1, 0, 0.43, -0.17 + i * 0.115);
  for (let i = 0; i < 3; i++) g.box(wood, 1.7, 0.1, 0.035, 0, 0.58 + i * 0.13, -0.26 - i * 0.03);
  for (const k of [-0.72, 0.72]) {
    g.box(M.dark, 0.05, 0.44, 0.44, k, 0, -0.02);
    g.box(M.dark, 0.05, 0.5, 0.05, k, 0.44, -0.27, { rx: -0.2 });
    g.box(M.dark, 0.05, 0.04, 0.46, k, 0.62, -0.02);
  }
  g.box(M.snow, 1.72, 0.048, 0.085, 0, 0.93, -0.32);
  g.sph(M.snow, 1, -0.25, 0.46, 0.01, { sx: 0.55, sy: 0.064, sz: 0.2, seg: 7, rings: 4 });
  const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z);
  for (const [mat2, list] of g.parts) for (const geo of list) {
    geo.applyMatrix4(m);
    B.push(mat2, geo);
  }
  blocks.push({ x: x - Math.cos(ry) * 0.5, z: z + Math.sin(ry) * 0.5, r: 0.5 }, { x: x + Math.cos(ry) * 0.5, z: z - Math.sin(ry) * 0.5, r: 0.5 });
}
function planter(B, M, blocks, x, z, w, d, r, tones) {
  B.box(M.stone("#bfb6a8"), w, 0.46, d, x, 0, z, { tile: 1.4 });
  B.box(M.soil, w - 0.14, 0.03, d - 0.14, x, 0.44, z);
  flowers(B, M, x, 0.47, z, w - 0.2, d - 0.2, r, tones);
  blocks.push({ x, z, r: Math.max(w, d) * 0.55 });
}
function streetTree(B, G, M, blocks, x, z, r, y = 0) {
  if (Math.abs(x) < 48) return streetPine(THREE, B, G, M, blocks, x, z, y);
  G.sheet(M.metal("#2a2c2f", 0.7), 1.25, 1.25, x, 0.012, z);
  const twig = rng2(71 + Math.abs(131 * x + z * 9)), h = 4.3 + twig() * 0.76;
  B.cyl(M.wood("#6a453b"), 0.073, 0.15, h * 0.78, x, y, z, 8);
  for (let i = 0; i < 6; i++) {
    const rad = 1.015 - i * 0.121, base = y + 1.14 + i * (h - 1.16) / 6;
    const height = 1.47 - i * 0.084;
    B.cyl(M.paint(i % 2 ? "#194553" : "#14364b"), 0.018, rad, height, x, base, z, 10, { ry: i * 0.71 });
    B.cyl(M.snow, 0.025, rad * 0.88, height * 0.88, x, base + height * 0.155, z, 10, { ry: i * 0.71 });
    for (let j = 0; j < 9; j++) {
      const a = j * Math.PI * 2 / 9 + i * 0.71;
      B.sph(M.glow("#ffe3a1", 2.35), 0.042, x + Math.sin(a) * rad * 0.97, base + 0.062, z + Math.cos(a) * rad * 0.97, { seg: 5, rings: 3 });
    }
  }
  blocks.push({ x, z, r: 0.32 });
}
function bike(B, M, blocks, x, z, ry, color) {
  const g = new Batch(), fr = M.paint(color, 0.4), tyre = M.paint("#1b1b1d", 0.9);
  for (const k of [-0.52, 0.52]) {
    g.push(tyre, new THREE.TorusGeometry(0.33, 0.022, 6, 24), k, 0.35, 0);
    g.cyl(M.metal("#9a9da3", 0.3), 0.02, 0.02, 0.06, k, 0.32, 0, 6, { rx: Math.PI / 2 });
  }
  const tube = (x1, y1, x2, y2, rad = 0.018) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    g.push(fr, new THREE.CylinderGeometry(rad, rad, L, 6), (x1 + x2) / 2, (y1 + y2) / 2, 0, 0, 0, Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2);
  };
  tube(-0.52, 0.35, -0.12, 0.78);
  tube(-0.12, 0.78, 0.36, 0.82);
  tube(0.36, 0.82, 0.52, 0.35);
  tube(-0.12, 0.78, 0.05, 0.36);
  tube(0.05, 0.36, 0.36, 0.82);
  tube(-0.52, 0.35, 0.05, 0.36);
  tube(0.36, 0.82, 0.34, 1);
  g.box(tyre, 0.24, 0.04, 0.1, -0.14, 0.82, 0);
  g.box(M.metal("#9a9da3", 0.3), 0.04, 0.03, 0.46, 0.34, 1, 0);
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.12, ry, 0, "YXZ")).setPosition(x, 0, z);
  for (const [mat2, list] of g.parts) for (const geo of list) {
    geo.applyMatrix4(m);
    B.push(mat2, geo);
  }
  blocks.push({ x, z, r: 0.55 });
}
var lite47 = false;
function silkLantern(B, M, halos, x, top, z, side) {
  const brass = M.brass(), red2 = M.glow("#a85550", 1.08), blue2 = M.glow("#54758e", 0.95);
  const silk3 = side < 0 ? M.paint("#883943") : M.paint("#4e647c");
  B.cyl(brass, 0.017, 0.017, 0.22, x, top - 0.22, z, 7);
  B.cyl(brass, 0.045, 0.265, 0.105, x, top - 0.32, z, 4, { ry: Math.PI / 4 });
  B.cyl(M.snow, 0.045, 0.224, 0.075, x, top - 0.273, z, 4, { ry: Math.PI / 4 });
  const y = top - 0.94;
  B.box(red2, 0.326, 0.32, 0.326, x, y + 0.307, z);
  B.box(blue2, 0.326, 0.307, 0.326, x, y, z);
  for (const hh of [0, 0.3, 0.615]) B.box(brass, 0.371, 0.023, 0.371, x, y + hh, z);
  for (const i of [-1, 1]) for (const k of [-1, 1]) {
    B.box(brass, 0.021, 0.61, 0.021, x + i * 0.164, y + 0.012, z + k * 0.164);
  }
  for (const k of [-1, 1]) {
    B.box(brass, 0.114, 0.114, 8e-3, x, y + 0.254, z + k * 0.172, { rz: Math.PI / 4 });
    B.box(M.glow("#ffe299", 1.1), 0.068, 0.068, 0.01, x, y + 0.277, z + k * 0.178, { rz: Math.PI / 4 });
  }
  B.cyl(brass, 0.099, 0.05, 0.067, x, y - 0.061, z, 8);
  B.push(silk3, new THREE.OctahedronGeometry(0.063), x, y - 0.098, z);
  B.cyl(brass, 0.044, 0.044, 0.037, x, y - 0.176, z, 8);
  for (let i = -2; i < 3; i++) {
    const len = 0.196 + 0.024 * Math.cos(i * 1.8);
    B.cyl(silk3, 0.01, 0.014, len, x + 0.021 * i, y - 0.17 - len, z + 8e-3 * Math.sin(i), 5, { rz: i * 0.039 });
  }
  halos.push([x, y + 0.396, z + 0.09, 1.35]);
}
function snowDrifts(B, M, plaza, len, south) {
  const r = rng2(17037);
  function bank(x, z, rx, rz, ry) {
    B.sph(M.snow, 1, x, -0.035, z, { sx: rx, sy: ry, sz: rz, seg: lite47 ? 9 : 14, rings: lite47 ? 5 : 8 });
  }
  for (const k of [-1, 1]) {
    B.box(M.snow, 0.54, 0.095, south, k * (HW + 0.08), 0.922, south * 0.5);
    for (let j = 0; j < 14; j++) bank(k * (4.83 + r() * 0.18), 0.65 + j * 1.25, 0.44 + r() * 0.33, 1.04 + r() * 0.53, 0.13 + r() * 0.25);
    for (let j = 0; j < 10; j++) bank(k * (4.88 + r() * 0.17), -len * (j + 0.45) / 10, 0.23 + r() * 0.2, 1.25 + r() * 0.38, 0.086 + r() * 0.15);
    for (let j = 0; j < 9; j++) bank(k * (2.69 + r() * 0.3), 2 + j * 1.88, 0.18 + r() * 0.18, 0.66 + r() * 0.84, 0.072 + r() * 0.064);
    const span = (k < 0 ? 3 : 2) * 9.1;
    for (const sign of [-1, 1]) for (let j = 0; j < (k < 0 ? 11 : 7); j++) {
      bank(k * (13.6 + span * (j + 0.5) / (k < 0 ? 11 : 7)), plaza.z + sign * (4.91 + r() * 0.13), 1.28 + r() * 0.48, 0.33 + r() * 0.18, 0.12 + r() * 0.14);
    }
    for (let j = 0; j < 8; j++) {
      const a = 0.94 + j * 0.087;
      bank(k * Math.cos(a) * 11.55, plaza.z - 11.55 * Math.sin(a), 1.06 + r() * 0.36, 0.72 + r() * 0.3, 0.25 + r() * 0.28);
    }
  }
  B.box(M.snow, HW * 2 + 0.74, 0.096, 0.64, 0, 0.923, south);
}
function iceBloom(B, M, halos, pz) {
  const heart = M.glow("#b2f4ff", 2.13);
  B.push(M.ice, new THREE.TorusGeometry(2.37, 0.092, 5, 40), 0, 0.624, pz, Math.PI / 2);
  B.push(M.snow, new THREE.TorusGeometry(1.055, 0.052, 5, 26), 0, 2.25, pz, Math.PI / 2);
  B.push(M.ice, new THREE.OctahedronGeometry(1), 0, 3.74, pz, 0, 0.48, 0, 0.43, 0.82, 0.43);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, u = Math.sin(a), v = Math.cos(a), size = i % 2 ? 0.49 : 0.68;
    const gem = new THREE.OctahedronGeometry(1);
    gem.scale(0.176, size, 0.176);
    gem.rotateZ(-0.76);
    gem.rotateY(a - Math.PI / 2);
    B.push(M.ice, gem, u * 0.432, 3.35, pz + v * 0.432);
    B.push(heart, new THREE.OctahedronGeometry(0.085), u * 0.848, 3.85, pz + v * 0.848, 0, a, 0, 0.53, 1.42, 0.53);
  }
  B.push(heart, new THREE.OctahedronGeometry(0.116), 0, 4.71, pz, 0, 0.32, 0, 0.54, 1, 0.54);
  halos.push([0, 3.7, pz, 1.68], [0, 4.72, pz, 0.8]);
}
function buildStreet({ scene, M, S, T: T5, projects, street, lite }) {
  lite47 = !!lite;
  const local = iceDistrict(M, S, T5.glacier, lite);
  M = local.M;
  S = local.S;
  const plan = planStreet(projects.slice(0, 6)), { len, plaza } = plan, r = rng2(20261201), B = new Batch(), G = new Batch(), halos = [], blocks = [], sites = [];
  const root = new THREE.Group();
  scene.add(root);
  const doorZ = [[], []];
  for (const lot of plan.lots) {
    const s = buildProject(S, lot.p, lot.i, lot.w, DEPTH);
    s.side = lot.side;
    s.group.position.set(lot.side ? HW : -HW, 0, lot.z);
    s.group.rotation.y = lot.side ? -Math.PI / 2 : Math.PI / 2;
    s.group.updateMatrixWorld(true);
    root.add(s.group);
    const w2l = (v) => s.group.localToWorld(v);
    s.doorW = w2l(new THREE.Vector3(s.door[0], 0, s.door[1]));
    s.hit.userData.site = s;
    {
      const fx = lot.side ? HW : -HW, fz = (s.doorW.z + lot.z) / 2;
      s.yaw = Math.atan2(-(fx - s.doorW.x), -(fz - s.doorW.z));
    }
    for (const h of s.halos) {
      const v = w2l(new THREE.Vector3(h[0], h[1], h[2]));
      halos.push([v.x, v.y, v.z, h[3]]);
    }
    for (const b of s.blocks) {
      const v = w2l(new THREE.Vector3(b[0], 0, b[1]));
      blocks.push({ x: v.x, z: v.z, r: b[2] });
    }
    doorZ[lot.side].push(s.doorW.z + 0.31 * ((s.doorW.z + lot.z) / 2 - s.doorW.z));
    sites.push(s);
  }
  {
    const M2 = M, S2 = S;
    const wings = [{ k: -1, n: 3 }, { k: 1, n: 2 }];
    for (const { k, n } of wings) {
      const start2 = 13.6, span = n * 9.1, end = start2 + span;
      for (let j = 0; j < 2 * n + (k > 0 ? 1 : 0); j++) {
        const i2 = (k < 0 ? 6 : 12) + j, p = projects[i2], north = j % 2 === 0, cap = j === 2 * n;
        const x = k * (cap ? end : start2 + (Math.floor(j / 2) + 0.5) * 9.1), z = plaza.z + (cap ? 0 : north ? -HW : HW);
        const b = buildProject(S2, p, i2, cap ? 2 * HW : 9.1, DEPTH);
        b.side = north ? 0 : 1;
        b.wing = k;
        b.group.position.set(x, 0, z);
        b.group.rotation.y = cap ? -Math.PI / 2 : north ? 0 : Math.PI;
        root.add(b.group);
        b.group.updateMatrixWorld(true);
        const world = (v) => b.group.localToWorld(v);
        b.doorW = world(new THREE.Vector3(b.door[0], 0, 3));
        b.hit.userData.site = b;
        b.yaw = Math.atan2(b.doorW.x - x, b.doorW.z - z);
        for (const [hx, hy, hz, rad] of b.halos) {
          const v = world(new THREE.Vector3(hx, hy, hz));
          halos.push([v.x, v.y, v.z, rad]);
        }
        for (const [bx, bz, rad] of b.blocks) {
          const v = world(new THREE.Vector3(bx, 0, bz));
          blocks.push({ x: v.x, z: v.z, r: rad });
        }
        sites.push(b);
      }
      const L2 = end - 8, cx = k * (8 + L2 / 2), pz2 = plaza.z;
      G.sheet(M2.cobble, L2, 5, cx, 0, pz2, { tile: 1.7 });
      for (const a of [-1, 1]) {
        G.sheet(M2.flag, L2, HW - 2.5, cx, 0, pz2 + a * (HW + 2.5) / 2, { tile: 2.4 });
        G.box(M2.stone("#ab9b8d"), L2, 0.035, 0.18, cx, -0.012, pz2 + 2.5 * a, { tile: 1.2 });
        for (let j = 0; j < n; j++) {
          const x = k * (start2 + 9.1 * j), z = pz2 + a * 3.7;
          if (j % 2 === (a > 0 ? 1 : 0)) lamp(B, M2, halos, blocks, x, z);
          else streetTree(B, G, M2, blocks, x, z, r);
        }
      }
      if (k < 0) {
        B.box(M2.frozen("#d7f6ff"), 0.45, 0.9, HW * 2, -end, 0, pz2, { tile: 1.3 });
        bench(B, M2, blocks, -end + 0.82, pz2, Math.PI / 2);
        for (const a of [-1, 1]) lamp(B, M2, halos, blocks, -end + 0.55, pz2 + 3.7 * a);
      }
      for (let j = 0; j < n * 2; j++) {
        const x = k * (start2 + 2 + j * 4.55), w = [];
        for (let h = 0; h <= 16; h++) {
          const d = (h - 8) / 8, y = 4.75 + 0.97 * d * d, z = pz2 + d * HW;
          w.push(new THREE.Vector3(x, y, z));
          if (h % 2) {
            B.sph(M2.glow("#ffda98", 3), 0.068, x, y - 0.06, z, { seg: 6, rings: 4 });
            halos.push([x, y - 0.06, z, 0.75]);
          }
        }
        root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(w), new THREE.LineBasicMaterial({ color: "#32251f" })));
      }
    }
  }
  for (const site of sites.slice(0, 6)) local.spill(B, site);
  for (const k of [-1, 1]) for (const dz of [-1, 1]) {
    const x = k * 13.6, z = plaza.z + dz * 9.2, face2 = -k * Math.PI / 2;
    const wall = M.frozen("#d9f6ff"), beam = M.paint("#473332"), ridge = M.paint("#183342"), grain2 = rng2(1237 + dz + k * 3);
    const h = k === 1 && dz === -1 ? 8.51 : 7.1;
    B.box(wall, 0.052, h, 7.998, x, -2e-3, z, { tile: 3.32 });
    B.box(beam, 0.16, 0.1, 8.03, x - k * 0.052, 0.36, z);
    B.box(ridge, 0.44, 0.165, 8.12, x - k * 0.132, 3.52, z);
    B.box(M.snow, 0.54, 0.106, 8.2, x - k * 0.13, 3.684, z);
    for (let j = 0; j < 17; j++) {
      const len2 = 0.095 + grain2() ** 3 * 0.46;
      B.cyl(M.ice, 0.04 + grain2() * 0.034, 2e-3, len2, x - k * 0.345, 3.55 - len2, z + 7.65 * (grain2() - 0.5), 5);
    }
    for (const y of [1.25, 4.68]) for (const offset of [-2.26, 0, 2.26]) {
      const zz = z + offset;
      B.box(beam, 0.073, 1.69, 1.27, x - k * 0.05, y - 0.11, zz);
      B.panel(S.pane(grain2, grain2() > 0.26), 1.1, 1.48, x - k * 0.101, y, zz, { ry: face2 });
      B.box(M.snow, 0.23, 0.076, 1.47, x - k * 0.134, y - 0.115, zz);
      B.panel(M.pool("#ff9f42", 0.23), 3.76, 3.93, x - k * 0.12, y - 1.22, zz, { ry: face2 });
    }
  }
  for (const k of [-1, 1]) for (let j = 0; j < 5; j++) {
    for (const s of [-1, 1]) B.sph(M.snow, 0.252, k * 2.57, 5e-3, 5.1 + j * 2.94 + s * 0.18, { sy: 0.31, sz: 1.58, seg: 7, rings: 4 });
  }
  for (const b of sites) {
    b.approach = b.group.localToWorld(new THREE.Vector3(b.door[0] * 0.15, 0, b.style === "marquee" ? 7.25 : 5.65));
    b.yaw = Math.atan2(b.approach.x - b.group.position.x, b.approach.z - b.group.position.z);
    b.pitch = { marquee: 0.345, terrace: 0.18, gallery: 0.19, gable: 0.328 }[b.style];
  }
  const clearOfDoors = (side, z, pad = 1.5) => doorZ[side].every((d) => Math.abs(d - z) > pad);
  const inGarden = (side, z) => plan.gardens.some((g) => g.side === side && z <= g.z0 && z >= g.z1);
  const zS = APRON, zN = -len - 1, L = zS - zN, zc = (zS + zN) / 2, lane = 2.5;
  G.sheet(M.cobble, lane * 2, L, 0, 0, zc, { tile: 1.7 });
  for (const k of [-1, 1]) {
    G.sheet(M.flag, HW - lane, L, k * (HW + lane) / 2, 0, zc, { tile: 2.4, u0: k * 0.31 });
    G.box(M.stone("#b9c8ce"), 0.22, 0.03, L, k * lane, -0.012, zc, { tile: 1.2 });
  }
  const disc = new THREE.CircleGeometry(plaza.r, 56);
  {
    const uv = disc.attributes.uv, pos = disc.attributes.position;
    for (let i2 = 0; i2 < uv.count; i2++) uv.setXY(i2, pos.getX(i2) / 2.6, pos.getY(i2) / 2.6);
  }
  G.push(M.cobblePlaza, disc, plaza.x, 0.012, plaza.z, -Math.PI / 2, 0, 0);
  const ring = new THREE.RingGeometry(plaza.r - 1.6, plaza.r, 56, 1);
  {
    const uv = ring.attributes.uv, pos = ring.attributes.position;
    for (let i2 = 0; i2 < uv.count; i2++) uv.setXY(i2, pos.getX(i2) / 2.4, pos.getY(i2) / 2.4);
  }
  G.push(M.flagPlaza, ring, plaza.x, 0.02, plaza.z, -Math.PI / 2, 0, 0);
  const lawn = new THREE.CircleGeometry(420, 48);
  {
    const uv = lawn.attributes.uv, pos = lawn.attributes.position;
    for (let i2 = 0; i2 < uv.count; i2++) uv.setXY(i2, pos.getX(i2) / 7, pos.getY(i2) / 7);
  }
  G.push(M.grass, lawn, 0, -1.25, zc, -Math.PI / 2, 0, 0);
  G.sheet(M.grass, 145, 65, 0, -0.08, -30, { tile: 6 });
  G.sheet(M.water, 165, 25, 0, -0.76, 14.9);
  G.sheet(M.water, 110, 38, 0, -0.07, plaza.z - 28, { tile: 5 });
  const spark = M.glow("#ffc980", 1.12);
  for (let j = 0; j < 260; j++) {
    const z = 3 + r() * 22, x = (r() - 0.5) * 85;
    G.sheet(spark, 0.12 + r() * 1.42, r() * 0.042 + 0.014, x, -0.743, z);
  }
  for (let j = 0; j < 140; j++) G.sheet(spark, 0.1 + r() * 1.7, r() * 0.069 + 0.01, (r() - 0.5) * 14, -0.06, plaza.z - 12 - r() * 18);
  const gz = 3.2, gx = 3.55, gh = 4.7;
  for (const k of [-1, 1]) {
    B.box(M.frozen("#adf5ff"), 0.7, 0.9, 0.7, k * gx, 0, gz, { tile: 1.4 });
    B.cyl(M.dark, 0.08, 0.1, gh - 0.9, k * gx, 0.9, gz, 10);
    B.sph(M.dark, 0.14, k * gx, gh + 0.12, gz);
    blocks.push({ x: k * gx, z: gz, r: 0.55 });
    B.push(M.dark, new THREE.TorusGeometry(0.5, 0.025, 6, 16, Math.PI / 2), k * (gx - 0.5), gh - 1.35, gz, 0, 0, k > 0 ? Math.PI / 2 : 0);
  }
  const title = street.title.toUpperCase(), bw = gx * 2 - 0.5, bh = 0.92;
  const gt = canvasTex2(canvas2(1024, Math.round(1024 * bh / bw), (x, W, H) => {
    x.fillStyle = "#10354c";
    x.fillRect(0, 0, W, H);
    x.strokeStyle = "#f1dcae";
    x.lineWidth = 5;
    x.strokeRect(12, 12, W - 24, H - 24);
    x.lineWidth = 2;
    x.strokeRect(22, 22, W - 44, H - 44);
    x.fillStyle = "#f6e7c4";
    x.textAlign = "center";
    x.textBaseline = "middle";
    let size = H * 0.62;
    for (; ; ) {
      x.font = fontCSS("caps", size);
      const tw = [...title].reduce((a, ch) => a + x.measureText(ch).width, 0) + size * 0.14 * (title.length - 1);
      if (tw < W - 110 || size < 14) break;
      size -= 2;
    }
    spaced(x, title, W / 2, H / 2 + size * 0.06, size * 0.14);
  }));
  const gm = M.sign(gt, 0.5);
  B.box(M.dark, bw + 0.1, bh + 0.1, 0.08, 0, gh - 1, gz);
  B.panel(gm, bw, bh, 0, gh - 0.95, gz + 0.045);
  B.panel(gm, bw, bh, 0, gh - 0.95, gz - 0.045, { ry: Math.PI });
  B.box(M.dark, 0.02, 0.5, 0.02, 0, gh - 1.5, gz);
  B.box(M.glow("#ffd9a0", 3.4), 0.2, 0.28, 0.2, 0, gh - 1.78, gz);
  B.box(M.dark, 0.24, 0.04, 0.24, 0, gh - 1.5, gz);
  halos.push([0, gh - 1.64, gz, 2.2]);
  pool(B, M, 0, gz, 3, 3, "#ffb060", 0.36);
  B.box(M.snow, bw + 0.14, 0.085, 0.18, 0, gh + 0.012, gz);
  for (const k of [-1, 1]) {
    gooseSpot(k * 2.2);
    const x = k * 2.69;
    B.box(M.dark, 0.08, 0.08, 0.68, x, gh - 1.04, gz + 0.23);
    silkLantern(B, M, halos, x, gh - 1.04, gz + 0.49, k);
    for (let j = 0; j < 5; j++) {
      const len2 = 0.125 + 0.074 * (1 + Math.cos(j * 2.9 + k));
      B.cyl(M.ice, 0.038, 4e-3, len2, k * (1.68 + j * 0.126), gh - 1.003 - len2, gz + 0.029, 5);
    }
  }
  const timber = M.paint("#793228"), jade2 = M.paint("#15716d"), tile = M.paint("#16395c"), gold4 = M.glow("#ffbe60", 1.45);
  for (const k of [-1, 1]) {
    const x = k * gx;
    B.cyl(timber, 0.135, 0.18, 3.63, x, 0.84, gz, 12);
    B.cyl(M.ice, 0.27, 0.3, 0.3, x, 0.77, gz, 12);
    for (const y of [1.05, 3.33, 3.48, 4.47]) B.cyl(M.brass(), 0.182, 0.187, 0.064, x, y, gz, 12);
    B.box(jade2, 0.54, 0.2, 0.94, x, gh - 0.18, gz);
    B.box(timber, 0.8, 0.12, 1.12, x, gh + 0.01, gz);
    B.box(gold4, 0.54, 0.032, 0.975, x, gh - 0.04, gz);
  }
  const roofY = (x) => gh + 0.16 + 0.58 * Math.pow(Math.abs(x) / 4.6, 3.8);
  for (let i2 = -18; i2 < 18; i2++) {
    const x = (i2 + 0.5) * 0.255, a = roofY(x - 0.128), b = roofY(x + 0.128), h = (a + b) / 2, rz = Math.atan2(b - a, 0.255);
    const width = Math.hypot(0.255, b - a) + 0.01;
    B.box(jade2, width, 0.125, 1.22, x, h - 0.105, gz, { rz });
    B.box(timber, width, 0.08, 1.34, x, h + 0.02, gz, { rz });
    B.box(gold4, width, 0.022, 1.36, x, h + 0.095, gz, { rz });
    for (const k of [-1, 1]) {
      B.box(tile, width, 0.14, 0.914, x, h + 0.195, gz + k * 0.39, { rz, rx: k * 0.44 });
      B.box(M.snow, width, 0.09, 0.923, x, h + 0.312, gz + k * 0.39, { rz, rx: k * 0.44 });
      B.cyl(tile, 0.094, 0.094, 0.94, x, h - 0.272, gz + k * 0.423, 8, { rx: Math.PI * 0.5 + k * 0.44 });
      B.sph(M.brass(), 0.041, x, h + 0.456 - 0.402, gz + k * 0.854, { seg: 6, rings: 4 });
    }
    B.box(tile, width, 0.135, 0.22, x, h + 0.49, gz, { rz });
    B.box(M.snow, width, 0.086, 0.25, x, h + 0.62, gz, { rz });
  }
  for (const k of [-1, 1]) {
    for (let n = 0; n < 5; n++) {
      const z = 5.1 + n * 2.94, x = k * 2.51;
      B.box(M.frozen("#cdf6ff"), 0.33, 0.54, 0.33, x, 0, z, { tile: 1.3 });
      blocks.push({ x, z, r: 0.18 });
      B.box(M.brass(), 0.362, 0.05, 0.362, x, 0.54, z);
      for (const ix of [-1, 1]) for (const iz of [-1, 1]) B.box(M.dark, 0.02, 0.32, 0.02, x + 0.142 * ix, 0.58, z + 0.142 * iz);
      B.box(M.dark, 0.37, 0.04, 0.37, x, 0.886, z);
      B.cyl(M.dark, 0.054, 0.262, 0.123, x, 0.926, z, 4, { ry: Math.PI * 0.25 });
      B.cyl(M.snow, 0.047, 0.246, 0.113, x, 0.954, z, 4, { ry: Math.PI * 0.25 });
      B.box(M.glow("#ffb65b", 2.45), 0.251, 0.286, 0.251, x, 0.591, z);
      B.cyl(M.brass(), 0.022, 0.052, 0.08, x, 1.047, z, 8);
      halos.push([x, 0.705, z, 1.87]);
      pool(B, M, x, z, 2.13, 2.8, "#ffb45c", 0.52);
    }
  }
  function gooseSpot(x) {
    for (const dz of [0.4, -0.4]) {
      B.box(M.dark, 0.03, 0.03, 0.4, x, gh + 0.08, gz + dz / 2);
      B.sph(M.glow("#ffe3b0", 3), 0.05, x, gh + 0.04, gz + dz, { seg: 6, rings: 4 });
    }
  }
  const wallM = M.frozen("#c6f3ff");
  for (const k of [-1, 1]) {
    const x = k * (HW + 0.08);
    B.box(wallM, 0.45, 1.35, zS, x, -1, zS / 2, { tile: 1.2 });
    B.box(M.sill, 0.5, 0.09, zS, x, 0.84, zS / 2);
    for (let z = 0.2; z < zS; z += 0.58) B.cyl(M.dark, 0.042, 0.06, 0.55, x, 0.32, z, 6);
    for (let z = 2; z < zS; z += 5) {
      B.box(wallM, 0.62, 1, 0.62, x, 0, z, { tile: 1.25 });
      B.box(M.sill, 0.72, 0.12, 0.72, x, 1, z);
      lamp(B, M, halos, blocks, x, z, { h: 3.34 });
    }
    planter(B, M, blocks, k * (HW - 0.75), zS - 1.2, 1.1, 1.1, r);
    for (let j = 0; j < 9; j++) gatePine(THREE, B, M, k * (8 + j * 3), -r() * 4 + 1.7, r, { h: 6 + r() * 7, crown: 2.45, hue: j % 3 ? 0.28 : 0.1 });
  }
  B.box(wallM, HW * 2 + 0.6, 0.84, 0.5, 0, 0, zS, { tile: 1.25 });
  B.box(M.sill, HW * 2 + 0.7, 0.09, 0.6, 0, 0.84, zS);
  for (const side of [0, 1]) {
    const lots = plan.lots.filter((l) => l.side === side);
    if (!lots.length) continue;
    const k = side ? 1 : -1, last = lots[lots.length - 1], ends = [[0, 1]];
    if (Math.abs(last.z0 - last.w + len) < 0.05) ends.push([-len, -1]);
    for (const [z, f] of ends) {
      for (const dx of [2.3, 5.4]) {
        const x = k * (HW + dx), y = 4.75;
        B.panel(S.pane(r, dx < 3), 0.95, 1.6, x, y, z + f * 0.03, { ry: f > 0 ? 0 : Math.PI });
        B.box(M.cream, 1.09, 0.07, 0.08, x, y - 0.07, z + f * 0.04);
        B.box(M.cream, 1.09, 0.07, 0.08, x, y + 1.6, z + f * 0.04);
        for (const e of [-1, 1]) B.box(M.cream, 0.07, 1.74, 0.08, x + e * 0.51, y - 0.07, z + f * 0.04);
        B.box(M.cream, 0.95, 0.05, 0.09, x, y + 0.78, z + f * 0.04);
        B.box(M.sill, 1.3, 0.09, 0.26, x, y - 0.16, z + f * 0.1);
      }
      gatePine(THREE, B, M, k * (HW + 3.6), z + f * 2.25, r, { h: 6.8, crown: 2.5, hue: f > 0 ? 0.1 : 0.28 });
    }
  }
  for (const g of plan.gardens) {
    const k = g.side ? 1 : -1, gl = g.z0 - g.z1, gzc = (g.z0 + g.z1) / 2, x0 = k * (HW + 0.2);
    B.box(wallM, 0.4, 0.7, gl, x0, 0, gzc, { tile: 1.6 });
    B.box(M.sill, 0.5, 0.08, gl, x0, 0.7, gzc);
    hedge(B, M, 0.9, 1.25, gl - 0.3, k * (HW + 0.9), 0, gzc, r);
    G.sheet(M.grass, DEPTH + 4, gl, k * (HW + 1.3 + (DEPTH + 4) / 2), 0.03, gzc, { tile: 5 });
    if (plan.lots.some((l) => l.side === g.side)) B.box(M.brick("#dcc7a2"), DEPTH, 3.4, 0.3, k * (HW + DEPTH / 2), 0, g.z0 - 0.15, { tile: 2.2 });
    const n = Math.max(1, Math.round(gl / 4.2));
    for (let i2 = 0; i2 < n; i2++) {
      const z = g.z0 - (i2 + 0.5) * gl / n;
      tree(B, M, k * (HW + 3 + r() * 2.5), z + (r() - 0.5), r, { h: 5.5 + r() * 2, crown: 2.2 + r() * 0.6, hue: [0.11, 0.27, 0.3, 0.09][r() * 4 | 0] });
      if (gl > 5) tree(B, M, k * (HW + 7.5 + r() * 3), z + (r() - 0.5) * 3, r, { h: 6.5 + r() * 2, crown: 2.6, hue: 0.28 });
    }
    if (gl > 3.4) bench(B, M, blocks, k * (HW - 0.55), gzc, k > 0 ? -Math.PI / 2 : Math.PI / 2);
    if (gl > 6) for (const dz of [-1, 1]) planter(B, M, blocks, k * (HW - 0.7), gzc + dz * Math.min(2.6, gl / 2 - 1), 1.5, 0.7, r);
  }
  const kerb = lane + 0.62;
  const nudge = (side, z, pad) => {
    for (let n = 0; n < 9; n++) for (const sg of [1, -1]) {
      const zz = z + sg * n * 0.5;
      if (zz < 1 && zz > -len - 1.2 && clearOfDoors(side, zz, pad)) return zz;
    }
    return z;
  };
  for (const side of [0, 1]) {
    const k = side ? 1 : -1, mine = plan.lots.filter((l) => l.side === side), bounds = [0, ...mine.map((l) => l.z0 - l.w)];
    if (bounds[bounds.length - 1] > -len + 0.5) bounds.push(-len);
    bounds.forEach((bz, j) => {
      const z = Math.max(-len + 0.9, Math.min(-0.9, bz));
      if ((j + side) % 2 === 0) lamp(B, M, halos, blocks, k * kerb, nudge(side, z, 1.45));
      else streetTree(B, G, M, blocks, k * (kerb - 0.05), nudge(side, z, 1.6), r);
    });
    mine.forEach((l, j) => {
      if ((j + side) % 2 === 0 && clearOfDoors(side, l.z, 2) && blocks.every((q) => Math.hypot(q.x - k * (kerb + 0.05), q.z - l.z) > 1.6)) planter(B, M, blocks, k * (kerb + 0.05), l.z, 0.7, 1.5, r);
    });
  }
  if (sites.length > 2) {
    const s = sites[Math.min(2, sites.length - 1)], k = s.side ? 1 : -1, z = s.doorW.z + (s.door[0] > 0 === !!s.side ? -1 : 1) * 2.6 * (s.side ? 1 : -1);
    if (clearOfDoors(s.side, z, 1.4) && blocks.every((b) => Math.hypot(b.x - k * (HW - 0.42), b.z - z) > 1)) bike(B, M, blocks, k * (HW - 0.42), z, s.side ? 0.15 : Math.PI - 0.15, "#2f6f8f");
  }
  const bulbM = M.glow("#ffdc9c", 3.6), wire = [], top = 5.6;
  let prev = null, i = 0;
  for (let z = -1.6; z > -len + 0.8; z -= 3.3, i++) {
    const side = i % 2, k = side ? 1 : -1, here = new THREE.Vector3(k * (HW - 0.08), top + i % 3 * 0.12, z);
    if (inGarden(side, z) || !plan.lots.some((l) => l.side === side)) {
      here.x = k * (HW + 0.4);
      B.cyl(M.dark, 0.05, 0.07, top + 0.3, here.x, 0, z, 8);
    }
    if (prev) {
      const n = Math.round(prev.distanceTo(here) / 0.62), sag = 0.75;
      for (let j = 0; j <= n; j++) {
        const t = j / n, p = prev.clone().lerp(here, t);
        p.y -= sag * 4 * t * (1 - t);
        wire.push(p);
        if (j > 0 && j < n) {
          B.sph(bulbM, 0.055, p.x, p.y - 0.07, p.z, { seg: 6, rings: 4 });
          if (j % 2) halos.push([p.x, p.y - 0.07, p.z, 0.62]);
        }
      }
    }
    prev = here;
  }
  if (wire.length) {
    const lg = new THREE.BufferGeometry().setFromPoints(wire);
    root.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: "#15171a" })));
  }
  const px = plaza.x, pz = plaza.z, PR = plaza.r, st = M.ice, st2 = M.frozen("#acdcff");
  B.cyl(st2, 2.5, 2.6, 0.16, px, 0, pz, 32);
  B.cyl(st, 2.4, 2.46, 0.4, px, 0.16, pz, 32);
  B.cyl(st2, 2.56, 2.5, 0.1, px, 0.5, pz, 32);
  B.cyl(M.water, 2.25, 2.25, 0.02, px, 0.585, pz, 32);
  B.cyl(st, 0.3, 0.42, 0.5, px, 0.5, pz, 12);
  B.cyl(st2, 0.22, 0.3, 0.95, px, 1, pz, 12);
  B.cyl(st, 1.05, 0.28, 0.28, px, 1.9, pz, 24);
  B.cyl(st2, 1.1, 1.05, 0.06, px, 2.18, pz, 24);
  B.cyl(M.water, 0.96, 0.96, 0.02, px, 2.225, pz, 24);
  B.cyl(st, 0.1, 0.16, 0.55, px, 2.2, pz, 8);
  B.sph(st2, 0.19, px, 2.9, pz, { seg: 14, rings: 10 });
  B.cyl(M.jet, 0.012, 0.05, 0.5, px, 3.05, pz, 6);
  blocks.push({ x: px, z: pz, r: 2.85 });
  pool(B, M, px, pz, 5.5, 5.5, "#ffb873", 0.16);
  for (let a = 0; a < 40; a++) {
    const ang = (a + 0.5) / 40 * 6.283, x = px + Math.sin(ang) * (PR + 0.2), z = pz + Math.cos(ang) * (PR + 0.2);
    if (z > pz && Math.abs(x) < HW + 0.5 || Math.abs(z - pz) < HW + 1) continue;
    const seg = 6.283 * (PR + 0.2) / 40 + 0.06;
    B.box(wallM, seg, 0.75, 0.4, x, 0, z, { ry: ang, tile: 1.6 });
    B.box(M.sill, seg, 0.08, 0.5, x, 0.75, z, { ry: ang });
    if (a % 2) hedge(B, M, seg * 2, 1.3, 0.8, px + Math.sin(ang) * (PR + 0.95), 0, pz + Math.cos(ang) * (PR + 0.95), r, ang);
  }
  for (const ang of [2.54, -2.54]) {
    const x = px + Math.sin(ang) * (PR - 1), z = pz + Math.cos(ang) * (PR - 1);
    bench(B, M, blocks, x, z, ang + Math.PI);
  }
  for (const ang of [0.82, -0.82, 2.28, -2.28, 2.84, -2.84]) lamp(B, M, halos, blocks, px + Math.sin(ang) * (PR - 0.9), pz + Math.cos(ang) * (PR - 0.9));
  for (const ang of [0.93, -0.93, 2.22, -2.22]) streetTree(B, G, M, blocks, px + Math.sin(ang) * (PR - 2.2), pz + Math.cos(ang) * (PR - 2.2), r);
  const far = lite ? 34 : 60;
  for (let n = 0; n < far; n++) {
    const a = r() * 6.283, zone = r();
    let x, z;
    if (zone < 0.5) {
      const k = r() < 0.5 ? -1 : 1;
      x = k * (HW + DEPTH + 2 + r() * 20);
      z = zS + 12 - r() * (len + 46);
    } else if (zone < 0.75) {
      x = (r() - 0.5) * 50;
      z = zS + 3 + r() * 16;
      if (Math.abs(x) < HW + 1.5) x += Math.sign(x || 1) * (HW + 2);
    } else {
      const rr = PR + 3 + r() * 18;
      x = px + Math.sin(a) * rr;
      z = pz + Math.cos(a) * rr;
      if (z > pz && Math.abs(x) < HW + DEPTH + 1) continue;
    }
    if (Math.abs(z - pz) < 14.5 || z < pz && Math.abs(x) < 11 || z > 2 && z < 26) continue;
    (z > zS || z < plaza.z + 3 && Math.abs(x) < 26 ? gatePine.bind(null, THREE) : tree)(B, M, x, z, r, { h: 6 + r() * 4.5, crown: 2.4 + r() * 1.4, hue: [0.27, 0.3, 0.25, 0.11, 0.09, 0.31][r() * 6 | 0], y: -0.1 });
  }
  for (const k of [-1, 1]) {
    const x = 5.6 * k, z = pz + 5.4;
    B.cyl(M.dark, 0.052, 0.09, 3.5, x, 0, z, 10);
    blocks.push({ x, z, r: 0.16 });
    B.sph(M.glow("#ffdfa3", 2.9), 0.145, x, 3.5, z);
    halos.push([x, 3.5, z, 1.7]);
    const board = canvasTex2(canvas2(768, 170, (c, w, h) => {
      c.fillStyle = "#182e34";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = c.fillStyle = "#ffe6b9";
      c.lineWidth = 5;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.font = "bold 78px sans-serif";
      c.textAlign = "center";
      c.fillText(k < 0 ? "West Lane  07\u201312" : "East Lane  13\u201317", 384, 111);
    }));
    B.box(M.dark, 2.94, 0.67, 0.11, x, 2.44, z);
    for (const a of [-1, 1]) B.panel(M.sign(board, 0.7), 2.9, 0.64, x, 2.46, z + a * 0.064, { ry: a < 0 ? Math.PI : 0 });
  }
  iceBloom(B, M, halos, pz);
  for (let i2 = 0; i2 < 24; i2++) {
    const a = i2 * Math.PI / 12, u = Math.sin(a), v = Math.cos(a);
    const x = 1.54 * u, z = pz + 1.54 * v;
    const h = 0.37 + 0.17 * Math.cos(a * 8) + 0.075 * Math.sin(3 * a);
    B.cyl(M.ice, 0.138, 0.183, h, x, 0.59, z, 6);
    B.cyl(M.ice, 0, 0.138, 0.16, x, 0.59 + h, z, 6);
    B.sph(M.glow("#ffd798", 1.75), 0.052, 2.31 * u, 0.698, pz + 2.31 * v, { seg: 7, rings: 4 });
    if (i2 % 3 === 0) halos.push([2.31 * u, 0.72, pz + 2.31 * v, 1.16]);
  }
  B.cyl(M.glow("#79eaff", 0.93), 2.26, 2.26, 0.019, 0, 0.599, pz, 40);
  B.cyl(M.glow("#93faff", 1.21), 0.956, 0.956, 0.018, 0, 2.244, pz, 28);
  for (let j = 0; j < 26; j++) {
    const a = j * Math.PI / 13, x = Math.sin(a) * 1.055, z = pz + Math.cos(a) * 1.055, h = 0.29 + 0.18 * Math.sin(a * 7);
    B.cyl(M.ice, 0.047, 3e-3, h, x, 2.215 - h, z, 5);
  }
  snowDrifts(B, M, plaza, len, zS);
  for (let j = 0; j < 35; j++) {
    const x = (j % 2 ? 1 : -1) * (9 + r() * 45), z = pz - 15 - r() * 14, h = 3 + r() * 7;
    if (Math.abs(x) < 30) {
      gatePine(THREE, B, M, x, z, rng2(j * 637 + 19), { h, crown: h * 0.255 });
      continue;
    }
    B.cyl(M.paint("#493834"), 0.1, 0.23, h * 0.55, x, -1, z, 6);
    for (let a = 0; a < 4; a++) {
      const skirt = h * (0.26 - 0.037 * a), y = h * (0.12 + 0.16 * a);
      B.cyl(M.paint(["#18363d", "#214345", "#2c5055", "#3a5c61"][a]), 0, skirt, h * 0.46, x, y, z, 8);
      B.cyl(M.snow, 0, skirt * 0.8, h * 0.362, x, y + h * 0.112, z, 8);
    }
  }
  for (const layer of [0, 1]) {
    const pos = [], ind = [], cols = [], c = new THREE.Color(), N = 462;
    for (let i2 = 0; i2 <= N; i2++) {
      const a = 2 * Math.PI * i2 / N, rad = 120 + layer * 82;
      const ht = 0.085 + 0.04 * Math.cos(9 * a + 0.6) + 0.051 * Math.sin(5 * a + layer) + 0.019 * Math.sin(23 * a + layer) + r() * 8e-3 + 4e-3 * Math.sin(a * 81) + 35e-4 * Math.sin(a * 49 + layer);
      const boost = Math.min(1, Math.abs(a - Math.PI - 0.13) * 2.8);
      const h = rad * (3e-3 + boost * (ht + 0.025 + layer * 0.072));
      const x = Math.sin(a) * rad, z = zc + Math.cos(a) * rad;
      pos.push(x, -2, z, x, h, z);
      c.set(layer ? "#696a88" : "#28364a").multiplyScalar(0.94 + Math.sin(i2) * 0.05);
      cols.push(c.r * 0.5, c.g * 0.6, c.b * 0.73);
      c.lerp(M.snow.color, Math.max(0, Math.min(0.68, (h / rad - 0.088 - layer * 0.061) * 6.3)));
      cols.push(c.r, c.g, c.b);
      if (i2) {
        const k = i2 * 2;
        ind.push(k - 2, k - 1, k, k, k - 1, k + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    g.setIndex(ind);
    g.computeVertexNormals();
    root.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, vertexColors: true })));
  }
  {
    const seg = 72, rings = [70, 110, 165, 240, 330], pos = [], col2 = [], idx = [], c = new THREE.Color();
    const hgt = (a, k) => [0, 5, 13, 9, 0][k] * (1 + 0.55 * Math.sin(a * 3 + 1.3) + 0.35 * Math.sin(a * 7 + 0.4) + 0.2 * Math.sin(a * 13));
    for (let k = 0; k < rings.length; k++) for (let s = 0; s <= seg; s++) {
      const a = s / seg * 6.283;
      pos.push(Math.sin(a) * rings[k], hgt(a, k) - 0.5, zc + Math.cos(a) * rings[k]);
      c.setHSL(0.58 + 0.03 * Math.sin(a * 5), 0.46, 0.28 + k * 0.032 + 0.03 * Math.sin(a * 9));
      col2.push(c.r, c.g, c.b);
    }
    for (let k = 0; k < rings.length - 1; k++) for (let s = 0; s < seg; s++) {
      const a = k * (seg + 1) + s, b = a + seg + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col2, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const hills = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
    root.add(hills);
  }
  local.finish({ halos, sites, plaza });
  G.build(root, { cast: false });
  B.build(root);
  return { root, plan, sites, blocks, halos, len, plaza, spawn: { x: 0, z: zS - 2.55, yaw: 0 }, south: zS - 1.3 };
}
function constrain(pos, st) {
  const cx = HW - 0.62, z0 = -st.len - 1.5, z1 = st.south, p = st.plaza, pr = p.r - 0.85;
  const clamp2 = (v, a, b) => Math.min(b, Math.max(a, v));
  const d = Math.hypot(pos.x, pos.z - p.z) || 1e-3, f = Math.min(1, pr / d);
  let nearest = Infinity, nx = pos.x, nz = pos.z;
  function test(x, z) {
    const d2 = (x - pos.x) ** 2 + (z - pos.z) ** 2;
    if (d2 < nearest) {
      nearest = d2;
      nx = x;
      nz = z;
    }
  }
  test(clamp2(pos.x, -cx, cx), clamp2(pos.z, z0, z1));
  test(clamp2(pos.x, -40.2, 31.12), clamp2(pos.z, p.z - cx, p.z + cx));
  test(pos.x * f, p.z + (pos.z - p.z) * f);
  pos.x = nx;
  pos.z = nz;
  for (const b of st.blocks) {
    const ex = pos.x - b.x, ez = pos.z - b.z, e = Math.hypot(ex, ez), min5 = b.r + 0.32;
    if (e < min5 && e > 1e-4) {
      pos.x = b.x + ex / e * min5;
      pos.z = b.z + ez / e * min5;
    }
  }
  return pos;
}

// web/public/hanbok/city/study/town.en.js?v=winter27a
import { route } from "./routes.js";

// web/public/hanbok/city/study/polar-sky.js?v=frost1
import * as THREE2 from "../vendor/three.module.min.js";
import { rng as rng3 } from "./kit.js?v=frost1";
function polarSky(lite) {
  const W = 3072, H = 768, R = rng3(28037), pan = document.createElement("canvas");
  pan.width = W;
  pan.height = H;
  const g = pan.getContext("2d", { willReadFrequently: true });
  const grad = g.createLinearGradient(0, 0, 0, H);
  for (const [t, c] of [[0, "#162333"], [0.19, "#26374a"], [0.315, "#354c62"], [0.415, "#54718a"], [0.462, "#849bad"], [0.5, "#b0becb"], [0.6, "#7891a8"], [1, "#385063"]]) grad.addColorStop(t, c);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "lighter";
  function haze(x, y, rx, ry, colors) {
    g.save();
    g.translate(x, y);
    g.scale(rx, ry);
    const bloom = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [t, c] of colors) bloom.addColorStop(t, c);
    g.fillStyle = bloom;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }
  const sunX = W * (0.5 + 0.0788 / (2 * Math.PI)), sunY = H * (0.5 - 0.0608 / Math.PI);
  haze(sunX, sunY, 366, 60, [[0, "#f5d4a3"], [0.19, "#e1ba8baa"], [0.6, "#c9a28b2f"], [1, "#a99b9600"]]);
  haze(sunX, sunY, 96, 43, [[0, "#fff9df"], [0.14, "#f6d3a3da"], [0.53, "#e7c5a62f"], [1, "#c7b4a200"]]);
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < W; i++) {
      const a = i / W * Math.PI * 2 - Math.PI;
      const wave = a + 0.11 * Math.sin(4 * a + 0.6 * k) + 0.034 * Math.cos(11 * a + k + 0.4);
      const ripple = Math.sin(18 * wave + 0.9 * k + 1.2 * Math.sin(11 * a)) * 0.17 + Math.sin(42 * a + k) * 0.042;
      const y = H * (0.393 - k * 0.048 + 0.036 * Math.sin(a * 4 + 1.04 + k * 2.3) + 0.021 * Math.sin(10 * wave + 0.3 + k) + 0.021 * ripple);
      const v2 = 0.55 + 0.21 * Math.sin(a * 38 + ripple * 4 + k) + 0.21 * Math.sin(a * 5 + 1.6 - k) + 0.08 * Math.sin(a * 85 + k);
      const height = (74 + 46 * Math.sin(a * 12 + 0.7) + R() * 34) * (1 + k * 0.29);
      const alpha = Math.min(0.92, (0.78 + 0.26 * R()) * v2) * (k === 0 ? .70 : k === 1 ? 0.47 : 0.24);
      const beam = g.createLinearGradient(0, y - height, 0, y + 12);
      const color = k === 2 ? "126,120,164" : k === 1 ? "89,151,175" : "94,196,158";
      for (const [t, opacity] of [[0, 0], [0.36, 0.057], [0.67, 0.27], [0.82, 0.62], [0.87, 0.96], [0.898, 0.74], [0.94, 0.15], [1, 0]]) {
        beam.addColorStop(t, "rgba(" + color + "," + alpha * opacity + ")");
      }
      g.fillStyle = beam;
      g.fillRect(i, y - height, 1, height + 13);
    }
  }
  for (let i = 0; i < 3550; i++) {
    const x = R() * W, y = 55 + R() * 275, s = R() ** 5;
    g.fillStyle = "rgba(210,245,255," + (0.21 + 0.55 * R()) + ")";
    g.fillRect(x, y, 0.5 + 1.2 * s, 0.6 + 1.1 * s);
    if (s > 0.968) haze(x + 0.5, y + 0.5, 2.8, 2.8, [[0, "#a3f5ffbb"], [1, "#229aff00"]]);
  }
  g.fillStyle = "#fff6d6";
  g.beginPath();
  g.arc(sunX, sunY, 5.25, 0, Math.PI * 2);
  g.fill();
  const field = new Uint32Array(g.getImageData(0, 0, W, H).data.buffer);
  const size = lite ? 384 : 512, faces = [];
  const v = new THREE2.Vector3();
  for (let side = 0; side < 6; side++) {
    const face2 = document.createElement("canvas");
    face2.width = face2.height = size;
    const ctx = face2.getContext("2d"), pix = ctx.createImageData(size, size), out = new Uint32Array(pix.data.buffer);
    for (let y = 0, j = 0; y < size; y++) for (let x = 0; x < size; x++, j++) {
      const u = 2 * (x + 0.5) / size - 1, t = 2 * (y + 0.5) / size - 1;
      switch (side) {
        case 0:
          v.set(1, -t, -u);
          break;
        case 1:
          v.set(-1, -t, u);
          break;
        case 2:
          v.set(u, 1, t);
          break;
        case 3:
          v.set(u, -1, -t);
          break;
        case 4:
          v.set(u, -t, 1);
          break;
        case 5:
          v.set(-u, -t, -1);
          break;
      }
      const col2 = W * (0.5 + Math.atan2(v.x, -v.z) / (Math.PI * 2)) | 0;
      const row = H * (0.5 - Math.asin(v.y / Math.sqrt(1 + u * u + t * t)) / Math.PI) | 0;
      out[j] = field[Math.min(H - 1, row) * W + col2 % W];
    }
    ctx.putImageData(pix, 0, 0);
    faces.push(face2);
  }
  const cube = new THREE2.CubeTexture(faces);
  cube.colorSpace = THREE2.SRGBColorSpace;
  cube.needsUpdate = true;
  return cube;
}

// web/public/hanbok/city/study/post.js?v=winter27a
import * as THREE3 from "../vendor/three.module.min.js";
var VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
var BRIGHT = `uniform sampler2D tMap; uniform float threshold; varying vec2 vUv;
void main(){ vec3 c = texture2D(tMap, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(threshold, threshold + 0.9, l), 1.0); }`;
var BLUR = `uniform sampler2D tMap; uniform vec2 dir; varying vec2 vUv;
void main(){ vec3 c = texture2D(tMap, vUv).rgb * 0.227027; vec2 o1 = dir * 1.384615, o2 = dir * 3.230769;
  c += (texture2D(tMap, vUv + o1).rgb + texture2D(tMap, vUv - o1).rgb) * 0.316216; c += (texture2D(tMap, vUv + o2).rgb + texture2D(tMap, vUv - o2).rgb) * 0.070270; gl_FragColor = vec4(c, 1.0); }`;
var MIX = `#include <tonemapping_pars_fragment>
uniform sampler2D tMap; uniform sampler2D tGlowA; uniform sampler2D tGlowB; uniform float glow; varying vec2 vUv;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec3 c = texture2D(tMap, vUv).rgb + (texture2D(tGlowA, vUv).rgb * 0.55 + texture2D(tGlowB, vUv).rgb * 0.9) * glow;
  vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.42;                                   // vignette
  c = AgXToneMapping(c); c = mix(c, c * vec3(1.03, 1.0, 0.95), 0.6);                 // a touch of warmth
  float lu = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(lu), c, 0.76);           // V48: \uC0C9\uC744 \uC0B4\uC9DD \uB20C\uB7EC \uC0AC\uC9C4 \uB290\uB08C
  c = (c - 0.5) * 1.02 + 0.5; c += (h21(vUv * 913.0) - 0.5) * 0.017;                 // \uB300\uBE44 + \uD544\uB984 \uC785\uC790
  gl_FragColor = sRGBTransferOETF(vec4(clamp(c, 0.0, 1.0), 1.0)); }`;
var FXAA = `uniform sampler2D tMap; uniform vec2 px; varying vec2 vUv;
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){ vec3 m = texture2D(tMap, vUv).rgb;
  float lNW = lum(texture2D(tMap, vUv + vec2(-1.0, -1.0) * px).rgb), lNE = lum(texture2D(tMap, vUv + vec2(1.0, -1.0) * px).rgb), lSW = lum(texture2D(tMap, vUv + vec2(-1.0, 1.0) * px).rgb), lSE = lum(texture2D(tMap, vUv + vec2(1.0, 1.0) * px).rgb), lM = lum(m);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec2 d = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float red = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125), inv = 1.0 / (min(abs(d.x), abs(d.y)) + red);
  d = clamp(d * inv, -8.0, 8.0) * px;
  vec3 a = 0.5 * (texture2D(tMap, vUv + d * (1.0 / 3.0 - 0.5)).rgb + texture2D(tMap, vUv + d * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tMap, vUv + d * -0.5).rgb + texture2D(tMap, vUv + d * 0.5).rgb); float lB = lum(b);
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? a : b, 1.0); }`;
function makePost(renderer) {
  const ext = renderer.extensions;
  if (!(ext.has("EXT_color_buffer_float") || ext.has("EXT_color_buffer_half_float"))) return null;
  const hdr = (depth) => new THREE3.WebGLRenderTarget(1, 1, { type: THREE3.HalfFloatType, depthBuffer: depth, minFilter: THREE3.LinearFilter, magFilter: THREE3.LinearFilter });
  const scene = hdr(true), half = hdr(false), a1 = hdr(false), a2 = hdr(false), b1 = hdr(false), b2 = hdr(false), out = new THREE3.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const mat2 = (frag, uniforms) => new THREE3.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const bright = mat2(BRIGHT, { tMap: { value: scene.texture }, threshold: { value: 0.92 } });
  const blur = mat2(BLUR, { tMap: { value: null }, dir: { value: new THREE3.Vector2() } });
  const mixM = mat2(MIX, { tMap: { value: scene.texture }, tGlowA: { value: a2.texture }, tGlowB: { value: b2.texture }, glow: { value: 0.3 }, toneMappingExposure: { value: 1 } });
  const fxaa = mat2(FXAA, { tMap: { value: out.texture }, px: { value: new THREE3.Vector2() } });
  const quad = new THREE3.Mesh(new THREE3.PlaneGeometry(2, 2), bright), cam = new THREE3.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false;
  const pass = (m, target) => {
    quad.material = m;
    renderer.setRenderTarget(target);
    renderer.render(quad, cam);
  };
  const still = hdr(true);
  still.depthTexture = new THREE3.DepthTexture(1, 1, THREE3.UnsignedIntType);
  const restore = mat2("uniform sampler2D colorTex;uniform sampler2D depthTex;varying vec2 vUv; void main(){gl_FragColor=texture2D(colorTex,vUv);gl_FragDepth=texture2D(depthTex,vUv).r;}", { colorTex: { value: still.texture }, depthTex: { value: still.depthTexture } });
  restore.depthWrite = restore.depthTest = true;
  restore.depthFunc = THREE3.AlwaysDepth;
  const size = new THREE3.Vector2();
  return {
    setSize() {
      renderer.getDrawingBufferSize(size);
      const w = size.x, h = size.y;
      still.setSize(w, h);
      scene.setSize(w, h);
      out.setSize(w, h);
      half.setSize(w >> 1, h >> 1);
      a1.setSize(w >> 2, h >> 2);
      a2.setSize(w >> 2, h >> 2);
      b1.setSize(w >> 3, h >> 3);
      b2.setSize(w >> 3, h >> 3);
      fxaa.uniforms.px.value.set(1 / w, 1 / h);
    },
    render(sc, camera, residents, changed) {
      mixM.uniforms.toneMappingExposure.value = renderer.toneMappingExposure;
      if (changed) {
        renderer.setRenderTarget(still);
        renderer.render(sc, camera);
      }
      pass(restore, scene);
      renderer.autoClear = false;
      renderer.render(residents, camera);
      renderer.autoClear = true;
      pass(bright, half);
      blur.uniforms.tMap.value = half.texture;
      blur.uniforms.dir.value.set(1 / a1.width, 0);
      pass(blur, a1);
      blur.uniforms.tMap.value = a1.texture;
      blur.uniforms.dir.value.set(0, 1 / a1.height);
      pass(blur, a2);
      blur.uniforms.tMap.value = a2.texture;
      blur.uniforms.dir.value.set(1.5 / b1.width, 0);
      pass(blur, b1);
      blur.uniforms.tMap.value = b1.texture;
      blur.uniforms.dir.value.set(0, 1.5 / b1.height);
      pass(blur, b2);
      pass(mixM, out);
      pass(fxaa, null);
    },
    dispose() {
      still.dispose();
      restore.dispose();
      [scene, half, a1, a2, b1, b2, out].forEach((t) => t.dispose());
      [bright, blur, mixM, fxaa].forEach((m) => m.dispose());
      quad.geometry.dispose();
    }
  };
}

// web/public/hanbok/city/study/citizens.js?v=winter27a
import * as T3 from "../vendor/three.module.min.js";
import * as T2 from "../vendor/three.module.min.js";
import * as T4 from "../vendor/three.module.min.js";
var portraits = /* @__PURE__ */ new WeakMap();
function makeHead(T42, kind = "lady") {
  let cache22 = portraits.get(T42);
  if (!cache22) portraits.set(T42, cache22 = /* @__PURE__ */ new Map());
  function instance(source) {
    const out = source.clone(), lid = out.getObjectByName("Eyelids");
    const faceMesh = out.children[0], original = faceMesh.geometry;
    const eyeOffsets2 = original.userData.eyeOffsets;
    let liveUV, fixedUV;
    if (original.attributes.uv) {
      const view = new T42.BufferGeometry();
      view.setIndex(original.index);
      for (const [key, value] of Object.entries(original.attributes)) view.setAttribute(key, value);
      fixedUV = original.attributes.uv;
      liveUV = fixedUV.clone().setUsage(T42.DynamicDrawUsage);
      view.setAttribute("uv", liveUV);
      view.boundingSphere = original.boundingSphere;
      faceMesh.geometry = view;
    }
    const blinkTimes = [0, 3.71, 4.03];
    const phase = (source.userData.copies++ * 1.79 + (kind === "guard" ? 0.55 : kind === "drummer" ? 1.43 : kind === "lady" ? 2.76 : 3.18)) % 4.4;
    out.userData.blink = (t) => {
      const q = (t + phase) % 8.86;
      let v = 0;
      for (const start2 of blinkTimes) {
        const x = q - start2;
        if (x >= 0 && x < 0.195) {
          v = x < 0.07 ? x / 0.07 : 1 - (x - 0.07) / 0.125;
          v = v * v * (3 - 2 * v);
          break;
        }
      }
      lid.morphTargetInfluences[0] = v;
      if (!liveUV) return;
      const glance = t + phase;
      const dx = (6.8 * Math.tanh(6 * Math.sin(0.83 * glance)) - 3.5 * Math.sin(1.3 * t) + 1.3 * Math.sin(3.7 * glance)) / 512;
      const dy = (1.85 * Math.sin(glance * 0.63) + 1.15 * Math.tanh(5 * Math.cos(glance * 1.8))) / 512;
      liveUV.clearUpdateRanges();
      for (let e = 0; e < 2; e++) {
        const start2 = eyeOffsets2[e], shift = e ? -dx : dx;
        for (let i = start2; i < start2 + 85; i++) {
          liveUV.setXY(i, fixedUV.getX(i) + shift, fixedUV.getY(i) + dy);
        }
        liveUV.addUpdateRange(2 * start2, 170);
      }
      liveUV.needsUpdate = true;
    };
    return out;
  }
  if (cache22.has(kind)) return instance(cache22.get(kind));
  const scholar = kind === "scholar", guard = kind === "guard";
  const male = scholar || guard, drum = kind === "drummer";
  const head = new T42.Group();
  head.name = "Portrait \u2022 " + kind;
  const { sin: sin7, cos: cos7, PI: PI6, max: max5, min: min5, sqrt: sqrt3, exp, abs: abs5 } = Math, tau3 = 2 * PI6;
  const blend = (a, b, t) => a + (b - a) * t;
  const colors = /* @__PURE__ */ new Map();
  function hue(c) {
    if (typeof c !== "number") return c;
    if (!colors.has(c)) colors.set(c, new T42.Color(c));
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
    const canvas3 = document.createElement("canvas");
    canvas3.width = canvas3.height = 512;
    const ctx = canvas3.getContext("2d");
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
    glow(0, 158, 77, 29, "#6f3635", male ? 0.22 : 0.105);
    glow(1, 20, 44, 24, "#afbad2", 0.11);
    glow(-2, 74, 12, 11, "#fa8b79", 0.16);
    glow(-3, 133, 42, 19, "#fff0da", 0.24);
    glow(0, 31, 17, 6, "#6b3230", 0.19);
    glow(0, 69, 18, 6, "#a33c29", 0.25);
    for (const side of sides) {
      ctx.save();
      ctx.scale(side, 1);
      glow(44, 84, 26, 17, "#de5b57", male ? 0.15 : 0.21);
      glow(41, 87, 20, 9, "#fed9cb", 0.14);
      glow(38, 59, 16, 12, "#8a6156", male ? 0.12 : 0.065);
      glow(63, 89, 18, 36, "#ceb7ae", 0.12);
      glow(55, 112, 9, 17, "#975b65", 0.07);
      glow(68, 72, 19, 62, "#653839", 0.19);
      glow(33, 110, 26, 15, "#8c4445", male ? 0.29 : 0.22);
      glow(29, 96, 21, 6, "#703131", scholar ? 0.24 : 0.15);
      glow(21, 45, 6, 5, "#94452f", 0.28);
      glow(10, 85, 6, 20, "#b77562", 0.2);
      glow(12, 67, 6, 4, "#af6242", 0.21);
      if (male) {
        glow(34, 24, 34, 22, "#625356", 0.14);
        stroke(43, 101, 48, 99, 53, 99, 0.7, "#77352a40");
        stroke(42, 101, 46, 98, 50, 96, 0.54, "#78342830");
      }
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
      glow(-side * 2.4, 1.42, 2.15, 1.6, "#f3e1c5", 0.35);
      disk(-side * 2.43, 1.44, 1.1, "#fff5e3");
      disk(side * 1.54, -1.56, 0.44, "#fbe4cb");
      ctx.restore();
    }
    ctx.fillStyle = "#9e9693";
    ctx.fillRect(252, 4, 256, 260);
    for (let i = 0; i < 600; i++) {
      const y = 9 + rand() * 238;
      stroke(258, y, 380, y - 33, 504, y + 8, 0.2 + rand() * 1.15, rand() < 0.36 ? "#ffefeb80" : "#352f3270");
    }
    const patch2 = ctx.getImageData(6, 16, 239, 327), pixels = patch2.data;
    for (let k = 0; k < pixels.length; k += 4) {
      const f = (rand() + rand() - 1) * 8;
      pixels[k] += f;
      pixels[k + 1] += f * 1.16;
      pixels[k + 2] += f * 1.3;
    }
    ctx.putImageData(patch2, 6, 16);
    const texture = new T42.CanvasTexture(canvas3);
    texture.colorSpace = T42.SRGBColorSpace;
    return texture;
  }
  const atlas2 = paint();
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
    const g = new T42.BufferGeometry();
    g.setAttribute("position", new T42.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new T42.Float32BufferAttribute(col2, 3));
    if (weave || params.map) g.setAttribute("uv", new T42.Float32BufferAttribute(uv, 2));
    if (target) g.morphAttributes.position = [new T42.Float32BufferAttribute(target, 3)];
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mat2 = new T42.MeshPhongMaterial({
      vertexColors: true,
      specular: 1447200,
      shininess: 23,
      ...params
    });
    const mesh = new T42.Mesh(g, mat2);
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
    const path = new T42.CatmullRomCurve3(points.map((p) => new T42.Vector3(...p)));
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
  const eyeOffsets = [];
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
    eyeOffsets.push(pos.length / 3);
    patch(16, 4, (u, v) => {
      const p = 2 * u - 1, [x, y, z] = eye(p, v, side);
      const Y = y - eyeCenter(p, side);
      return [
        x,
        y,
        z,
        atlas2 ? 16777215 : abs5(p) < 0.4 ? ink3 : 15589588,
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
    if (!atlas2) {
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
        const beads = new T42.CatmullRomCurve3(points.map((p) => new T42.Vector3(...p)));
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
  bake(kind + " \xB7 portrait", { side: T42.DoubleSide, map: atlas2, specular: 2169366, shininess: 32 });
  head.children[0].geometry.userData.eyeOffsets = eyeOffsets;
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
  bake("Eyelids", { side: T42.DoubleSide, map: atlas2, specular: 1052174 }, false, closed);
  if (scholar) {
    const texels = new Uint8Array(4 * 4 * 4);
    for (let i = 0; i < 16; i++) texels.set([255, i % 4 === 0 || i < 4 ? 255 : 100, 255, 255], i * 4);
    const gauze = new T42.DataTexture(texels, 4, 4, T42.RGBAFormat);
    gauze.wrapS = gauze.wrapT = T42.RepeatWrapping;
    gauze.magFilter = T42.LinearFilter;
    gauze.minFilter = T42.LinearMipmapLinearFilter;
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
      side: T42.DoubleSide,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
      alphaMap: gauze,
      forceSinglePass: true
    }, true);
  }
  head.userData.copies = 0;
  cache22.set(kind, head);
  return instance(head);
}
var TAU2 = Math.PI * 2;
var { sin: sin2, cos: cos2 } = Math;
var plum = "#7d1029";
var scarlet = "#e90727";
var gold = "#c6a879";
var pale = "#eee0c3";
var ink = "#301323";
function surface(T42, parent, name) {
  const p = [], c = [], uv = [], tri = [], cols = /* @__PURE__ */ new Map();
  function vertex(x, y, z, color, u = 0, v = 0) {
    if (typeof color === "string") {
      if (!cols.has(color)) cols.set(color, new T42.Color(color));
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
  function lathe(profile, steps = 16, axis = "y", start2 = 0) {
    grid(steps, profile.length - 1, (i, j, t) => {
      const [h, r, color] = profile[j], a = t * TAU2 + start2, x = r * sin2(a), z = r * cos2(a);
      return axis === "x" ? [h, -x, z, color] : [x, h, z, color];
    }, true);
  }
  function rod2(a, b, ra, color, rb = ra, n = 5) {
    const d = new T42.Vector3().fromArray(b).sub(new T42.Vector3().fromArray(a)).normalize();
    const x = new T42.Vector3(Math.abs(d.z) > 0.9 ? 1 : 0, 0, Math.abs(d.z) > 0.9 ? 0 : 1).cross(d).normalize();
    const z = x.clone().cross(d);
    grid(n, 1, (i, j, t) => {
      const A = j ? b : a, r = j ? rb : ra, u = r * sin2(t * TAU2), v = r * cos2(t * TAU2);
      return [A[0] + x.x * u + z.x * v, A[1] + x.y * u + z.y * v, A[2] + x.z * u + z.z * v, color];
    }, true);
  }
  function bead(x, y, z, r, color, height = r, n = 8) {
    grid(n, 4, (i, j, t, u) => {
      const s = r * sin2(u * Math.PI);
      return [x + s * sin2(TAU2 * t), y - height * cos2(Math.PI * u), z + s * cos2(TAU2 * t), color];
    }, true);
  }
  function done(options = {}, basic = false) {
    const geo = new T42.BufferGeometry();
    geo.setAttribute("position", new T42.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new T42.Float32BufferAttribute(c, 3));
    if (options.map) geo.setAttribute("uv", new T42.Float32BufferAttribute(uv, 2));
    geo.setIndex(tri);
    geo.computeVertexNormals();
    const mat2 = basic ? new T42.MeshBasicMaterial({ vertexColors: true, side: T42.DoubleSide, ...options }) : new T42.MeshPhongMaterial({ vertexColors: true, side: T42.DoubleSide, specular: 3678744, shininess: 32, ...options });
    const mesh = new T42.Mesh(geo, mat2);
    mesh.name = name;
    parent.add(mesh);
  }
  return { grid, lathe, rod: rod2, bead, done };
}
function painting(T42, width, height, paint) {
  if (typeof document === "undefined") return null;
  const canvas3 = document.createElement("canvas");
  canvas3.width = width;
  canvas3.height = height;
  paint(canvas3.getContext("2d"));
  const map = new T42.CanvasTexture(canvas3);
  map.colorSpace = T42.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function prop(name, build) {
  const cache22 = /* @__PURE__ */ new WeakMap();
  return (T42) => {
    if (!cache22.has(T42)) {
      const root = new T42.Group();
      root.name = name;
      build(T42, root);
      cache22.set(T42, root);
    }
    return cache22.get(T42).clone();
  };
}
var makeJanggu = prop("Janggu", (T42, g) => {
  const b = surface(T42, g, "Lacquer, skin and tension ropes");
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
  const at = (x, r, a) => [x, r * sin2(a), r * cos2(a)];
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
    const a = i * TAU2 / 12;
    const l = at(-0.217, 0.16, a), r = at(0.217, 0.16, a + TAU2 / 24);
    for (const k of [l, r]) b.bead(...k, 58e-4, pale, 55e-4, 6);
    const s = at(-0.052, 0.156, a + 55e-4), t = at(-0.052, 0.156, a - 55e-4);
    b.rod(l, s, 26e-4, "#f8de9a");
    b.rod(s, r, 26e-4, "#ffebb3");
    b.rod(l, t, 26e-4, "#f8de9a");
    b.rod(t, at(0.217, 0.16, a - TAU2 / 24), 26e-4, "#ffe5a9");
    b.grid(4, 1, (k, j, v, u) => {
      const A = a + (v - 0.5) * (j ? 0.128 : 0.101);
      return [...at(-0.069 + 0.049 * u, 0.159 + 2e-3 * sin2(v * Math.PI), A), k === 0 || k === 4 ? "#72121c" : "#e04124"];
    });
    b.rod(at(-0.029, 0.162, a - 0.062), at(-0.029, 0.162, a + 0.062), 18e-4, gold);
    b.bead(...at(-0.051, 0.162, a), 37e-4, pale, 37e-4, 5);
  }
  b.done({ emissive: 1116676 });
});
function plumPaper(ctx) {
  const { canvas: canvas3 } = ctx, grad = ctx.createLinearGradient(0, 0, 0, canvas3.height);
  grad.addColorStop(0, "#ffeaba");
  grad.addColorStop(0.52, "#fff5df");
  grad.addColorStop(1, "#e3b669");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas3.width, canvas3.height);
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
    ctx.arc(x, y, r, 0, TAU2);
    ctx.fill();
  };
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = ["#bcc7b440", "#91a9a250", "#526e7050"][k];
    ctx.beginPath();
    ctx.moveTo(0, 360);
    for (let x = 0; x < 770; x += 5) {
      const y = 150 + k * 26 + 31 * sin2(x * 0.03 + k * 2) + 19 * sin2(x * 0.064 + k) + 3 * sin2(x * 1.34) + 36 * sin2(x * 0.01 + k);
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
      const a = TAU2 * j / 5 + i;
      dot(x + 0.6 * r * sin2(a), y + 0.6 * r * cos2(a), r * 0.57, paint);
    }
    dot(x, y, 0.28 * r, "#ffca62");
    for (let j = 0; j < 5; j++) dot(x + 0.42 * r * sin2(j * 1.256), y + 0.42 * r * cos2(j * 1.256), 1.2, "#ffdb94");
  }
  for (const [x, y, r] of [[484, 96, 1.15], [535, 72, 0.83], [584, 104, 0.55]]) {
    stroke([[x - 20 * r, y - 11 * r], [x - 8 * r, y - 9 * r], [x, y], [x + 8 * r, y - 9 * r], [x + 18 * r, y - 12 * r]], 3.2 * r, "#29232a");
  }
  ctx.strokeStyle = "#aa1831";
  ctx.lineWidth = 3;
  ctx.strokeRect(608, 151, 19, 23);
  stroke([[613, 167], [613, 157], [622, 157], [622, 169], [618, 169], [618, 163]], 2.3, "#aa1831");
}
var makeFan = prop("Plum blossom folding fan", (T42, g) => {
  const paper = surface(T42, g, "Painted silk"), sticks = surface(T42, g, "Bamboo and silk knot");
  const map = painting(T42, 768, 384, plumPaper);
  const n = 18, ang = (i) => (i / n - 0.5) * Math.PI * 0.7;
  const polar = (i, r, z = 0) => [sin2(ang(i)) * r, cos2(ang(i)) * r, z];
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
var makeParasol = prop("Crimson ceremonial parasol", (T42, g) => {
  const b = surface(T42, g, "Vermilion silk, lacquered handle and gilding");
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
    [0.78, 0.014, "#703631"],
    [0.79, 0.018, gold],
    [0.81, 0.02, pale],
    [0.822, 0.027, "#74332f"],
    [0.84, 0.028, gold],
    [0.854, 0.024, pale],
    [0.866, 0.014, "#6b1513"],
    [1.31, 0.014, "#6f2e2d"],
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
  const ribs = 24, m = 4, at = (a, r, y) => [r * sin2(a), y, r * cos2(a)];
  const canopy = [
    [0.805, 1.09, gold],
    [0.804, 1.102, pale],
    [0.797, 1.108, "#9a1c30"],
    [0.736, 1.146, "#ac1c32"],
    [0.729, 1.151, gold],
    [0.722, 1.155, gold],
    [0.713, 1.16, "#951c35"],
    [0.58, 1.231, "#b0233e"],
    [0.35, 1.298, "#be2e42"],
    [0.156, 1.331, "#bd243a"],
    [0.149, 1.333, pale],
    [0.142, 1.334, gold],
    [0.136, 1.334, "#8d2037"],
    [0.045, 1.341, "#b02738"]
  ];
  b.grid(ribs * m, canopy.length - 1, (i, j, t) => {
    const [r, y, c] = canopy[j], u = i % m / m;
    return [...at(TAU2 * t, r, y - 0.016 * r * sin2(Math.PI * u)), c];
  }, true);
  for (let k = 0; k < ribs; k++) {
    const a = k / ribs * TAU2;
    b.rod(at(a, 0.017, 0.84), at(a, 0.576, 1.217), 5e-3, "#e09e4b", 4e-3);
    b.rod(at(a, 0.014, 1.323), at(a, 0.349, 1.287), 54e-4, gold, 48e-4);
    b.rod(at(a, 0.349, 1.287), at(a, 0.581, 1.22), 47e-4, gold, 47e-4);
    b.rod(at(a, 0.581, 1.22), at(a, 0.808, 1.085), 47e-4, gold, 51e-4);
    b.bead(...at(a, 0.809, 1.093), 0.012, pale, 0.011, 6);
  }
  for (const tier of [0, 1]) {
    const low = tier === 0, radius = low ? 0.775 : 0.809;
    const rows = low ? [[0, "#7d293c"], [0.011, pale], [0.026, "#911f35"], [0.063, "#ab2035"], [0.122, plum], [0.16, "#7a1d33"]] : [[0, gold], [9e-3, pale], [0.014, "#921f33"], [0.059, "#c02941"], [0.071, "#b12839"], [0.078, gold], [0.084, "#9a293e"]];
    b.grid(ribs * 8, rows.length - 1, (i, j, t) => {
      const u = i % 8 / 8, [h, col2] = rows[j];
      const drop = (1 - h / rows[rows.length - 1][0]) * (low ? 0.044 : 0.031) * sin2(Math.PI * u);
      const r = radius + 9e-3 * sin2(Math.PI * u) + 2e-3 * cos2(6 * Math.PI * u);
      return [...at(t * TAU2, r, (low ? 0.942 : 1.018) + h - drop), col2];
    }, true);
  }
  for (let i = 0; i < ribs; i++) {
    const a = TAU2 * i / ribs;
    if (!(i % 2)) {
      b.rod(at(a, 0.785, 0.96), at(a, 0.785, 0.912), 29e-4, gold);
      b.bead(...at(a, 0.785, 0.915), 0.012, pale, 0.014, 6);
      b.rod(at(a, 0.785, 0.902), at(a, 0.785, 0.818), 8e-3, "#a8223f", 0.018, 8);
      b.bead(...at(a, 0.785, 0.889), 0.012, gold, 8e-3, 6);
    }
    const A = a + Math.PI / ribs;
    b.grid(8, 1, (k, j, t) => {
      const r = j ? k % 2 ? 0.012 : 0.027 : 0;
      return [...at(A + r * sin2(t * TAU2) / 0.823, 0.824, 1.039 + r * cos2(t * TAU2)), j ? gold : pale];
    }, true);
  }
  b.done({ specular: 2496535, shininess: 21 });
});
var makeLantern = prop("Cheongsachorong", (T42, g) => {
  const b = surface(T42, g, "Handle, trim and pendants"), c = surface(T42, g, "Lit two-tone silk");
  const w = 0.083;
  for (let i = 0; i < 4; i++) {
    const a = i * TAU2 / 4, x = w * (sin2(a) + cos2(a)), z = w * (cos2(a) - sin2(a));
    b.rod([x, -0.345, z], [x, -0.079, z], 38e-4, ink);
    const axis = (u, y, h = w) => [h * sin2(a) + u * cos2(a), y, h * cos2(a) - u * sin2(a)];
    const trim = (u, y) => axis((u * 2 - 1) * w, y, w + 1e-3 + 6e-3 * sin2(Math.PI * u));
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
      const [y, col2] = silk3[j], shine = sin2(Math.PI * t), heat = j === 2 ? shine ** 3 * 0.68 : j === 3 ? shine ** 3 * 0.18 : j === 6 ? shine * 0.13 : 0;
      const color = new T42.Color(col2).lerp(new T42.Color(j >= 5 ? "#80c6ff" : "#ffbc58"), heat).multiplyScalar((0.55 + 0.54 * shine) * (j >= 5 ? 1.4 : 1.7));
      return [...axis((t * 2 - 1) * w, y, w + 6e-3 * shine), color];
    });
  }
  b.lathe([[-0.345, 0, gold], [-0.343, w * Math.SQRT2, gold]], 4, "y", Math.PI / 4);
  b.lathe([[-0.081, w * Math.SQRT2, ink], [-0.077, 0.104, gold], [-0.068, 0.078, "#321623"], [-0.064, 1e-3, ink]], 4, "y", Math.PI / 4);
  let prev = [-w, -0.079, 0];
  for (let i = 1; i <= 12; i++) {
    const v = i * Math.PI / 12, p = [-w * cos2(v), -0.079 + 0.079 * sin2(v), 0];
    b.rod(prev, p, 45e-4, i >= 5 && i <= 8 ? gold : ink);
    prev = p;
  }
  b.done();
  c.done({}, true);
  const map = painting(T42, 64, 64, (ctx) => {
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgba(255,240,200,1)");
    glow.addColorStop(0.35, "rgba(255,134,45,.47)");
    glow.addColorStop(0.7, "rgba(255,100,35,.12)");
    glow.addColorStop(1, "rgba(255,110,15,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
  });
  if (map) {
    const sprite = new T42.Sprite(new T42.SpriteMaterial({ map, depthWrite: false, transparent: true, blending: T42.AdditiveBlending, opacity: 0.65 }));
    sprite.name = "Lamplight";
    sprite.position.y = -0.268;
    sprite.scale.set(0.54, 0.54, 1);
    g.add(sprite);
  }
});
var PI2 = Math.PI;
var tau = PI2 * 2;
var { sin: sin22, cos: cos22 } = Math;
var cache2 = {};
function silk(base, shade3, theme, trim = "#ffe2a3") {
  const key = [base, shade3, theme, trim].join();
  if (cache2[key]) return cache2[key];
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
      oval2(x + 0.51 * d * sin22(a), y + 0.51 * d * cos22(a), 0.255 * d, 0.49 * d, -a, ct);
    }
    oval2(x, y, 0.26 * d, 0.26 * d, 0, cc);
    for (let i = 0; i < n; i++) {
      let a = tau * i / n;
      oval2(x + 0.32 * d * sin22(a), y + 0.32 * d * cos22(a), 0.055 * d, 0.055 * d, 0, cc);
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
      const d = 0.08 * sin22(i * 2.47);
      fold.addColorStop(i / 16, "#ffe7bf0d");
      fold.addColorStop((i + 0.23 + d) / 16, "#fff3df14");
      fold.addColorStop((i + 0.58 + d) / 16, "#10091820");
      fold.addColorStop((i + 0.74 + d) / 16, "#120f1f0a");
    }
    fold.addColorStop(1, "#ffe7bf0d");
    g.fillStyle = fold;
    g.fillRect(0, 0, c.width, c.height);
    const pleat = g.createLinearGradient(0, 0, 0, c.height * 0.46);
    pleat.addColorStop(0, "#13072160");
    pleat.addColorStop(0.54, "#27153012");
    pleat.addColorStop(1, "#14122600");
    g.fillStyle = pleat;
    g.fillRect(0, 0, c.width, c.height * 0.47);
  } else if (theme === "sleeve" || theme === "chest") {
    const shade4 = g.createLinearGradient(0, 0, c.width, 0);
    for (const [t, alpha] of [[0, "12"], [0.18, "08"], [0.25, "22"], [0.37, "00"], [0.62, "00"], [0.75, "22"], [0.83, "08"], [1, "12"]])
      shade4.addColorStop(t, "#231223" + alpha);
    g.fillStyle = shade4;
    g.fillRect(0, 0, c.width, c.height);
  }
  const map = new T4.CanvasTexture(c);
  map.colorSpace = T4.SRGBColorSpace;
  map.anisotropy = 2;
  return cache2[key] = new T4.MeshPhongMaterial({ map, side: T4.DoubleSide, shininess: 31, specular: theme === "skirt" ? 3157292 : 2565156 });
}
function fabric(group2, mat2, n, m) {
  const geo = new T4.BufferGeometry(), ix = [], uv = [], a = new T4.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3);
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    uv.push(i / n, 1 - j / m);
    if (i < n && j < m) {
      let p = j * (n + 1) + i;
      ix.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2);
    }
  }
  geo.setIndex(ix);
  geo.setAttribute("position", a);
  geo.setAttribute("uv", new T4.Float32BufferAttribute(uv, 2));
  const mesh = new T4.Mesh(geo, mat2);
  mesh.frustumCulled = false;
  group2.add(mesh);
  a.setUsage(T4.DynamicDrawUsage);
  const rings = Array.from({ length: n + 1 }, (_, i) => {
    const w = (i / n - 0.5) * tau;
    return [w, sin22(w), cos22(w)];
  });
  function update(f) {
    for (let j = 0; j <= m; j++) {
      const ring = f(j, j / m);
      for (let i = 0; i <= n; i++) {
        const ang = rings[i], pt = ring(ang[0], ang[1], ang[2]);
        a.setXYZ(j * (n + 1) + i, pt[0], pt[1], pt[2]);
      }
    }
    a.needsUpdate = true;
    geo.computeVertexNormals();
    const norm = geo.attributes.normal.array;
    for (let j = 0; j <= m; j++) {
      const l = j * (n + 1) * 3, r = l + n * 3;
      if (Math.abs(a.array[l] - a.array[r]) > 1e-5) continue;
      const x = norm[l] + norm[r], y = norm[l + 1] + norm[r + 1], z = norm[l + 2] + norm[r + 2];
      const scale = 1 / Math.max(1e-8, Math.sqrt(x * x + y * y + z * z));
      norm[l] = norm[r] = x * scale;
      norm[l + 1] = norm[r + 1] = y * scale;
      norm[l + 2] = norm[r + 2] = z * scale;
    }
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
var { sin: sin3, cos: cos3, pow: pow2, abs, max: max2, min: min2, sqrt, PI: PI22 } = Math;
var tau2 = 2 * PI22;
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
  m.rotation.x = -PI22 / 2;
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
  const [upper, deep, skirt, lower, tie, skin2, scale] = wardrobe[kind], drum = kind === "drummer", fan = kind === "scholar", guard = kind === "guard", man = fan || guard, lamp2 = kind === "attendant", lady = kind === "lady";
  const actor = new T2.Group();
  actor.name = kind;
  actor.scale.setScalar(scale);
  shade(actor);
  const body = group(actor), pivot = group(body, 0, 0.91), chest = group(pivot, 0, -0.91);
  const head = place(chest, makeHead(T2, lamp2 ? "lady" : kind), 0, 1.493, 8e-3);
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
  if (lady || lamp2) {
    const fur = lamp2 ? "#f9dfd4" : "#fff4ea";
    for (let s of [-1, 1]) {
      const pad = oval(chest, fur, s * 0.146, 1.354, 0, 0.134, 0.079, 0.145);
      pad.rotation.z = -s * 0.42;
      braid(chest, fur, [[0, 1.443, -0.049], [s * 0.09, 1.427, 0.024], [s * 0.164, 1.371, 0.095], [s * 0.149, 1.326, 0.141], [s * 0.07, 1.278, 0.145], [0, 1.269, 0.145]], 0.036);
      const edge = new T2.CatmullRomCurve3([
        [0, 1.253, 0.149],
        [s * 0.082, 1.286, 0.15],
        [s * 0.161, 1.323, 0.127],
        [s * 0.214, 1.33, 0.086],
        [s * 0.244, 1.327, 0.039]
      ].map((a) => V(...a)));
      const fleece = new T2.TubeGeometry(edge, 37, 0.023, 9, false), pts = fleece.attributes.position;
      const center = new T2.Vector3(), point = new T2.Vector3();
      for (let i = 0; i <= 37; i++) {
        edge.getPointAt(i / 37, center);
        for (let j = 0; j < 10; j++) {
          const id = i * 10 + j, a = j * tau2 / 9;
          point.fromBufferAttribute(pts, id).sub(center);
          point.multiplyScalar(1 + 0.113 * sin3(i * 2.84 + 4 * a) + 0.07 * cos3(5.69 * i - 3 * a)).add(center);
          pts.setXYZ(id, point.x, point.y, point.z);
        }
      }
      fleece.computeVertexNormals();
      place(chest, new T2.Mesh(fleece, mat(fur)));
    }
    oval(chest, gold2, 0, 1.27, 0.188, 0.031, 0.028, 0.012);
    oval(chest, skirt, 0, 1.27, 0.198, 0.02, 0.019, 9e-3);
  }
  let pendant;
  const knot = group(chest, 0.073, man ? 1.025 : 1.224, 0.139);
  const kc = man ? guard ? gold2 : "#556a92" : tie;
  oval(knot, kc, 0, 0, 0.019, 0.028, 0.023, 0.019);
  if (!man) braid(knot, kc, [[0, 0, 0.019], [-0.054, 0.018, 0.016], [-0.12, 0.024, 0.015], [-0.122, 1e-3, 0.018], [-0.058, -8e-3, 0.024], [0, 0, 0.025]], 0.013);
  const streamers = group(knot);
  ribbon(streamers, kc, [[0, 0, 0.016], [-0.024, -0.087, 0.03], [-0.031, -0.201, 0.056], [-6e-3, -0.313, 0.083], [0.02, -0.405, 0.121]], 0.033);
  ribbon(streamers, man ? kc : deep, [[6e-3, 3e-3, 0.02], [0.023, -0.09, 0.019], [0.052, -0.153, 0.025], [0.054, -0.25, 0.048], [0.077, -0.279, 0.06]], 0.03);
  if (!man) {
    const norigae = pendant = group(knot, -0.09, -0.09, 0.026);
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
  const prop2 = drum ? place(chest, makeJanggu(T2), 0.062, 0.992, 0.305) : fan ? place(chest, makeFan(T2)) : guard ? place(chest, makeParasol(T2)) : lamp2 ? place(chest, makeLantern(T2)) : null;
  if (drum) {
    prop2.position.z = 0.342;
    prop2.rotation.set(0.05, -0.24, 0.282, "ZYX");
    ribbon(chest, "#f5d674", [[-0.151, 1.409, 0.028], [-0.118, 1.367, 0.106], [-0.039, 1.29, 0.154], [0.096, 1.203, 0.16], [0.2, 1.096, 0.231]], 0.044);
    ribbon(chest, "#d8413a", [[-0.151, 1.409, 0.03], [-0.118, 1.367, 0.11], [-0.039, 1.29, 0.157], [0.096, 1.203, 0.164], [0.2, 1.096, 0.235]], 0.022);
    ribbon(chest, "#fbd988", [[-0.159, 1.4, 0.032], [-0.135, 1.387, -0.082], [2e-3, 1.25, -0.134], [0.169, 1.101, -0.065], [0.19, 1.047, 0.118]], 0.038);
  }
  const jacket = man ? fabric(body, silk(outer, ink2, "coat"), 88, 12) : null;
  function move(t, p = 5.42 * t, stride = 0.205) {
    const turn = sin3(1.32 * t), phase = cos3(p), step = sin3(p), rise = cos3(p * 2 - 0.21);
    const breath = sin3(1.58 * t + 0.24 * sin3(0.73 * t)), weight = sin3(p - 0.12);
    const hop = (drum ? 0.024 : man ? 0.012 : 9e-3) * (1 - rise), sway = (drum ? 0.053 : man ? 0.026 : 0.021) * weight;
    body.position.set(sway, hop, 4e-3 * sin3(2 * p - 0.29));
    chest.position.y = -0.91 + 28e-4 * breath;
    chest.scale.z = 1 + 5e-3 * breath;
    pivot.rotation.set(
      (drum ? 0.058 : fan ? 0.045 : 0.019) + 0.011 * sin3(2 * p) + 6e-3 * breath,
      drum ? 0.29 * sin3(p * 0.5) : 0.077 * cos3(p - 0.16) + 0.012 * turn,
      drum ? -0.115 * step : -0.024 * weight,
      "YXZ"
    );
    head.userData.blink?.(t);
    const glance = 0.12 * Math.tanh(2.4 * sin3(0.83 * t)) + 0.075 * sin3(1.3 * t) + 0.041 * cos3(0.79 * t);
    head.rotation.set(
      (drum ? -0.047 : fan ? 0.047 : 0.015) + 0.017 * sin3(2 * p - 0.5) + 0.021 * sin3(t * 1.21),
      glance - 0.53 * pivot.rotation.y,
      (drum ? 0.072 : 0.024) * sin3(p + 0.3) + 9e-3 * turn
    );
    streamers.rotation.set(-0.096 - 0.052 * sin3(1.6 * p), 0.075 * sin3(p), 0.135 * sin3(p - 0.5));
    if (pendant) pendant.rotation.set(-0.048 - 0.044 * sin3(2 * p - 0.88), 0.069 * turn, 0.095 * sin3(p - 0.71));
    for (let { s, feet, shin, trouser, footShade } of legs) {
      const walk = s * phase, fl = max2(0, -s * step), u = Math.acos(max2(-1, min2(1, -walk))) / PI22;
      const travel = fl > 0 ? -1 - 2 * u + u * u * (12 - 8 * u) : 2 * u - 1;
      const roll = fl * (0.12 - 0.41 * walk), lift = fl * fl * (drum ? 0.147 : 0.055);
      const up = lift + max2(0, 0.128 * sin3(roll), -0.072 * sin3(roll));
      const x = s * ((drum ? 0.119 : man ? 0.09 : 0.08) + 0.011 * fl), z = travel * stride;
      footShade.position.set(x, 7e-3, z + 0.025);
      footShade.material.opacity = max2(0, 0.98 - 9 * up);
      feet.position.set(x, up, z);
      feet.rotation.set(roll, s * (0.086 + 0.029 * fl), -0.033 * s * fl);
      const ankle = V(x, 0.071 + up, z - 0.018), knee = V(x + s * 9e-3, 0.461 + up * 0.5, z * 0.51 + 0.078 * fl + 0.018);
      shin(ankle, ankle.clone().lerp(knee, 0.64));
      trouser(ankle.clone().lerp(knee, 0.28), knee);
    }
    function row(v, coat) {
      const k = v * v, r = man ? 0.193 + 0.102 * v + 0.036 * k : 0.172 + 0.3 * pow2(v, 0.77) + (drum ? 0.063 : -0.045) * k;
      const y = top - (top - hem) * v + v * (coat ? 0.012 : 0) - v * hop * 0.66;
      return (w, s, c) => {
        const pleat = 16 * w + 0.57 * sin3(w * 4) + 0.29 * cos3(7 * w) + 1.21 * v * turn + 0.5 * sin3(p - v * 4) * v;
        const f = 1 + (0.043 + 0.016 * v) * cos3(pleat) + 0.022 * cos3(2 * pleat + 0.82 * sin3(3 * w)) + 0.024 * sin3(7 * w - 1.6 * v + 0.53 * turn) + 0.013 * sin3(9 * w + 5 * v + t * 1.94);
        let x = (r + (coat ? 0.028 : 0)) * s * f, z = (r * (man ? 0.78 : 0.864) + (coat ? 0.029 : 0)) * f * c;
        if (man) z += 0.056 * c * k * s * phase;
        const knee = max2(0, c) * max2(0, s * phase) * v * (1 - k);
        z += 0.047 * knee;
        const a = 0.036 * sin3(p - 1.53 * v) + (drum ? 0.19 : 0.064) * v * turn;
        return [
          x * cos3(a) + z * sin3(a) - k * sway * 0.6,
          y + 5e-3 * sin3(5 * w) + 0.023 * knee + k * ((drum ? 0.038 : 0.011) * sin3(w * 3 + p - 0.36) + 0.021 * phase * s),
          z * cos3(a) - x * sin3(a) + 0.014 * k * sin3(p - 1.36 * v)
        ];
      };
    }
    cloth((j, v) => row(v, false));
    if (man) jacket((j, v) => {
      let fn = row(v, true);
      return (w) => {
        w = w * 0.852 + PI22;
        return fn(w, sin3(w), cos3(w));
      };
    });
    for (let { s, hand, sleeve, stick, end, wrist } of arms) {
      let shoulder = V(s * 0.168, 1.356, 6e-3), h = V(s * (0.26 + 0.011 * sin3(p - 0.3)), 0.839 + 0.023 * phase * phase, 0.058 - 0.177 * s * cos3(p - 0.16));
      if (drum) {
        const a = (1 + cos3(p * 2 + (s === 1 ? PI22 : 0))) * 0.5;
        const b = pow2(a, 1.22), lift = pow2(a, 1.55) * (0.5 + 0.5 * cos3(p * 0.5 + s));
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
      } else if (lamp2 && s === 1) {
        h.set(0.402, 1.056 + 0.034 * phase, 0.197 + 0.06 * sin3(p));
        prop2.position.copy(h);
        prop2.rotation.set(0.21 * sin3(p), 0.29 * sin3(p), 0.047 * phase);
      } else if (lady || lamp2) {
        h.set(s * (lady ? 0.016 : 0.093), 1.046 - s * 0.023 + 0.015 * sin3(p), 0.211);
      }
      hand.position.copy(h);
      const loose = fan && s === 1 || guard && s === -1;
      hand.rotation.set(
        loose ? 0.24 * s * phase : drum ? 0.18 * phase : 0.033 * sin3(t),
        lady ? -s * 1.15 : -s * 0.44,
        loose ? 0.11 * s : drum ? 0.08 * step : 0.035 * step
      );
      let d = h.clone().sub(shoulder), mid = shoulder.clone().lerp(h, 0.5), l = d.length();
      let away = V(s * 0.49, -0.96, -0.36);
      away.addScaledVector(d, -away.dot(d) / (l * l)).normalize();
      const elbow = mid.addScaledVector(away, sqrt(max2(1e-3, 0.31 * 0.31 - l * l * 0.25)));
      const path = new T2.QuadraticBezierCurve3(shoulder, elbow.clone().multiplyScalar(1.86).addScaledVector(mid, -0.86), h);
      wrist(path.getPoint(0.866), h);
      let side = V(0, 0, 1);
      sleeve((j, v) => {
        let u = v * (lady ? 0.988 : 0.957), surf = path.getPoint(u), axis = path.getTangent(u);
        side = side.addScaledVector(axis, -side.dot(axis)).normalize();
        let vert = axis.clone().cross(side).normalize();
        const bell = sin3(PI22 * v), r = (0.073 + 0.019 * bell + 1e-3 * v) * (0.988 + 0.025 * cos3(29 * v + 3.2 * phase)) * (j === 0 ? 0.83 : j === 13 ? 0.62 : 1), drop = (man ? 0.159 : 0.084) * sin3(PI22 * v * 0.84) * (0.68 + 0.32 * abs(axis.x));
        return (w, S, C) => {
          let pt = surf.clone().addScaledVector(side, r * C * (1 + 0.044 * sin3(w * 7 + v * 5))).addScaledVector(vert, r * S * (1 + 0.056 * cos3(w * 6 + v * 3)));
          pt.y -= drop * pow2(max2(0, 0.5 - 0.5 * vert.y * S - 0.5 * side.y * C), 1.5);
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
var TAU22 = Math.PI * 2;
var { PI: PI3, cos: cos4, sin: sin4, abs: abs2, sqrt: sqrt2, max: max22, min: min22, pow: pow22 } = Math;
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
function textures(T42) {
  if (caches.has(T42)) return caches.get(T42);
  function paint(w, h, fn) {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    fn(c.getContext("2d"), w, h);
    const m = new T42.CanvasTexture(c);
    m.colorSpace = T42.SRGBColorSpace;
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
        b.arc(x, y, r, PI3, TAU22);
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
        b.rotate(TAU22 / 5);
        b.beginPath();
        b.ellipse(0, 11, 6, 12, 0, 0, TAU22);
        b.stroke();
      }
      b.restore();
    }
    for (const y of [14, 28, 476, 492]) stripe(y, y === 14 || y === 492 ? 8 : 3, bear ? "#c18945" : "#f6be5b");
  }));
  const coats = [false, true].map((bear) => paint(512, 384, (b, w, h) => {
    let seed = 339;
    const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    b.fillStyle = bear ? "#fffbed" : "#fffaf3";
    b.fillRect(0, 0, w, h);
    function wash(x, y, r, c) {
      const a2 = b.createRadialGradient(x, y, r * 0.12, x, y, r);
      a2.addColorStop(0, c);
      a2.addColorStop(1, "rgba(155,86,51,0)");
      b.fillStyle = a2;
      b.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (const d of pair) {
      wash(256 + d * 39, 179, bear ? 26 : 36, bear ? "#644432bd" : "#743117d9");
      wash(256 + d * 96, 246, 43, "#a6744e52");
    }
    for (let j = 0; j < 21800; j++) {
      const x = rand() * w, y = rand() * (h + 20) - 20, side = Math.tanh((x - 256) * 0.061), l = (bear ? 6 : 10) + rand() * (bear ? 13 : 30), bend = (rand() - 0.5) * l * 0.61, dx = (side * (0.34 + 0.25 * cos4(y * 0.04)) + 0.14 * sin4(x * 0.16) + 0.28 * (rand() - 0.5)) * l;
      b.lineWidth = 0.38 + rand() * 0.98;
      b.strokeStyle = rand() > 0.44 ? "rgba(255,255,251,.34)" : "rgba(110,67,39,.085)";
      b.beginPath();
      b.moveTo(x, y);
      b.quadraticCurveTo(x + dx * 0.7 + bend, y + 0.4 * l, x + dx, y + l);
      b.stroke();
    }
  }));
  const knit = paint(256, 128, (b, w, h) => {
    b.fillStyle = "#fff7ed";
    b.fillRect(0, 0, w, h);
    b.lineWidth = 2;
    for (let y = -4; y < h + 4; y += 5) for (let x = 0; x < w; x += 8) {
      b.beginPath();
      b.moveTo(x, y);
      b.lineTo(x + 4, y + 4);
      b.lineTo(x + 8, y);
      b.strokeStyle = "rgba(62,16,20,.24)";
      b.stroke();
    }
  });
  if (knit) knit.wrapS = knit.wrapT = T42.RepeatWrapping;
  const a = { badge, shadows, robes, coats, knit };
  caches.set(T42, a);
  return a;
}
function parts(T42, owner, label) {
  const points = [], indices = [], rgb = [], uv = [], normals = [], colors = /* @__PURE__ */ new Map();
  const v = (x, y, z, c, u = 0, w = 0, n = null) => {
    points.push(x, y, z);
    if (typeof c === "number") {
      if (!colors.has(c)) colors.set(c, new T42.Color(c));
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
      const s = sin4(t * PI3), a = TAU22 * u, X = w * s * sin4(a), Y = -h * cos4(t * PI3);
      return [x + X * cos4(tilt) - Y * sin4(tilt), y + Y * cos4(tilt) + X * sin4(tilt), z + d * s * cos4(a), col2];
    }, true);
  }
  function rod2(a, b, r, c, r2 = r, k = 5) {
    const dir = new T42.Vector3().fromArray(b).sub(new T42.Vector3().fromArray(a)).normalize();
    const right = new T42.Vector3(Math.abs(dir.z) > 0.91 ? 1 : 0, 0, Math.abs(dir.z) > 0.91 ? 0 : 1).cross(dir).normalize();
    const front = right.clone().cross(dir);
    patch(k, 1, (u, t) => {
      const A = t ? b : a, R = t ? r2 : r, X = R * sin4(TAU22 * u), Z = R * cos4(TAU22 * u);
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
    const g = new T42.BufferGeometry();
    g.setAttribute("position", new T42.Float32BufferAttribute(points, 3));
    g.setAttribute("color", new T42.Float32BufferAttribute(rgb, 3));
    if (options.map) g.setAttribute("uv", new T42.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    normals.forEach((n, i) => {
      if (n) g.attributes.normal.setXYZ(i, ...n);
    });
    const mat2 = basic ? new T42.MeshBasicMaterial({ vertexColors: true, side: T42.DoubleSide, ...options }) : new T42.MeshPhongMaterial({
      vertexColors: true,
      side: T42.DoubleSide,
      shininess: 19,
      specular: 1380879,
      emissive: 657157,
      ...options
    });
    const obj = new T42.Mesh(g, mat2);
    obj.name = label;
    owner.add(obj);
    return obj;
  }
  return { ball, patch, rod: rod2, wisp, done };
}
function fluff(b, R, x, y, z, rx, ry, rz, count, len, tint = cream) {
  for (let i = 0; i < count; i++) {
    const a = R() * TAU22, Y = 2 * R() - 1, X = sin4(a) * sqrt2(1 - Y * Y), Z = cos4(a) * sqrt2(1 - Y * Y), l = len * (0.52 + R() * 0.75), w = 0.37 + R() * 0.84;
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
function face(T42, parent, bear, R) {
  const b = parts(T42, parent, "Winter coat and whiskers");
  const rx = bear ? 111 : 104, ry = bear ? 107 : 103, rz = bear ? 103 : 96;
  b.patch(28, 16, (u, t) => {
    const a = (u - 0.5) * TAU22, s = sin4(t * PI3), y = -cos4(t * PI3);
    const cheek = Math.exp(-((y + 0.26) ** 2) * 6);
    return [
      rx * s * sin4(a) * (1 + 0.057 * cheek),
      ry * y,
      rz * s * cos4(a) + (bear ? 6 : 3) * cheek - 6 * sin4(PI3 * u) ** 12 * Math.exp(-((y - 0.09) ** 2) * 32),
      cream
    ];
  });
  fluff(b, R, 0, 0, 0, rx, ry, rz, 920, bear ? 9 : 10);
  for (const s of pair) {
    if (bear) {
      b.ball(s * 75, 78, -17, 33, 35, 27, ivory2, 14, 9, -s * 0.41);
      b.ball(s * 76, 78, 2, 21, 22, 10, shade2, 12, 7, -s * 0.41);
      b.ball(s * 73, 75, 7, 18, 18, 8, wheat, 10, 6);
      fluff(b, R, s * 75, 78, -17, 34, 35, 27, 124, 7);
    } else {
      b.patch(24, 13, (u, t) => {
        const a = u * TAU22, l = sin4(t * PI3) ** 0.57;
        return [s * (102 - 22 * t + 13 * sin4(PI3 * t)) + 41 * l * sin4(a), -96 + t * 174, 11 + 70 * l * cos4(a), u < 0.25 || u > 0.75 ? cream : ivory2];
      }, true);
      for (let i = 0; i < 535; i++) {
        const a = TAU22 * R(), f = 0.83 * R() + 0.043, l = sin4(f * PI3) ** 0.57, dl = R() * 15 + 11;
        b.wisp(
          s * (102 - 22 * f + 13 * sin4(PI3 * f)) + 41 * l * sin4(a),
          -96 + f * 174,
          11 + 70 * l * cos4(a),
          (s * (f - 0.28) * 0.49 + sin4(a) * 0.26) * dl,
          -dl,
          cos4(a) * 5,
          0.44 + R() * 0.95,
          i % 4 ? cream : ivory2,
          [sin4(a) * l, (f - 0.5) * 1.5, cos4(a) * l]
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
  const coat = textures(T42).coats[+bear];
  const fur = b.done({ map: coat, bumpMap: coat, bumpScale: 12e-4, specular: 394500, emissive: 1643533 });
  const attrs = fur.geometry.attributes;
  if (attrs.uv) for (let i = 0; i < attrs.position.count; i++) {
    const x = attrs.position.getX(i), y = attrs.position.getY(i), z = attrs.position.getZ(i);
    attrs.uv.setXY(i, 0.5 + Math.atan2(x, z) / TAU22, 0.5 + y / 278);
  }
  const eyes = parts(T42, parent, "Eyes, nose and small smile");
  const ey = bear ? 10 : 8, ex = bear ? 50 : 45, ez = bear ? 86 : 81, r = bear ? 12.6 : 15;
  for (const s of pair) {
    eyes.ball(s * ex, ey, ez - 6, r + 7, r + 7, 10, bear ? 12166030 : 11897705, 14, 8);
    eyes.ball(s * ex, ey, ez, r + 1.5, r + 1.7, r * 0.81, 2234400, 14, 9);
    eyes.ball(s * ex, ey, ez + 3, r - 1, r + 1, r * 0.78, 3745052, 14, 8);
    eyes.ball(s * ex, ey + 2, ez + 6, r * 0.77, r * 0.74, r * 0.66, 591890, 13, 8);
    eyes.ball(s * ex - 3, ey + r * 0.45, ez + r * 0.99, 2.7, 2.7, 1.9, 16777215, 7, 5);
    eyes.ball(s * ex + 4, ey - r * 0.22, ez + r * 1.08, 1.3, 1.3, 1, 13421823, 5, 4);
    const smile = [[0, -44, muzzle + 15], [s * 9, -50, muzzle + 15], [s * 21, -51, muzzle + 14], [s * 29, -49, muzzle + 15]];
    for (let j = 0; j < 3; j++) eyes.rod(smile[j], smile[j + 1], 1.4, 3745834, j === 2 ? 0.39 : 1.4);
  }
  eyes.patch(16, 10, (u, t) => {
    const l = sin4(t * PI3) ** 0.68;
    return [(t * 17 + 12) * l * sin4(TAU22 * u), -37 + t * 30, muzzle + 16 + 12 * l * cos4(TAU22 * u), t > 0.84 ? 2696752 : 1051924];
  }, true);
  for (const s of pair) eyes.ball(s * 10, -24, muzzle + 26, 4, 3, 2, 394249, 7, 5, s * 0.43);
  eyes.rod([0, -33, muzzle + 20], [0, -47, muzzle + 12], 1.6, black);
  const eyeMesh = eyes.done({ shininess: 67, specular: 5326404, emissive: 65795 });
  if (!bear) {
    const knot = parts(T42, parent, "Maru\u2019s topknot and yellow silk ribbon");
    for (let i = 0; i < 17; i++) {
      const a = TAU22 * i / 17, dx = sin4(a) * (27 + R() * 17), dz = cos4(a) * 21, dy = 38 + R() * 19;
      knot.patch(5, 4, (u, t) => {
        const r2 = 8 * sin4(t * PI3) ** 0.64;
        return [dx * t * t + r2 * cos4(TAU22 * u), 90 + dy * sin4(t * PI3 * 0.64), 4 + dz * t * t + r2 * sin4(TAU22 * u), i % 3 === 0 ? ivory2 : pearl];
      }, true);
    }
    for (let j = 0; j < 211; j++) {
      const a = R() * TAU22, h = R(), x = sin4(a), z = cos4(a);
      knot.wisp(
        18 * x,
        103 + h * 28,
        4 + z * 9,
        x * (22 + R() * 16),
        13 + R() * 14 - h * 14,
        z * 11,
        1.2 + R(),
        j % 4 === 0 ? ivory2 : pearl,
        [x * 0.6, 0.68, z * 0.6]
      );
    }
    for (const s of pair) {
      knot.patch(12, 5, (u, t) => {
        const q = TAU22 * u;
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
  const pos = eyeMesh.geometry.attributes.position, rest = pos.array.slice(), movable = [];
  for (let i = 0; i < rest.length; i += 3) if (abs2(rest[i]) > ex - r - 9 && rest[i + 1] > ey - r - 9) movable.push(i);
  let shut = 0;
  return (t) => {
    const cycle = ((t + (bear ? 1.55 : 0)) % 6.73 + 6.73) % 6.73;
    const u = min22(abs2(cycle - 2.08), abs2(cycle - 5.94));
    const close = u < 0.105 ? cos4(u * 14.96) ** 2 : 0;
    if (!close && !shut) return;
    for (const i of movable) {
      pos.array[i + 1] = ey + (rest[i + 1] - ey) * (1 - 0.93 * close) - close * 1.4;
      pos.array[i + 2] = rest[i + 2] - close * 5;
    }
    shut = close;
    pos.needsUpdate = true;
  };
}
function outfit(T42, root, bear, R, maps) {
  const r = bear ? 136 : 101, h = bear ? 126 : 99, d = bear ? 273 : 191;
  const b = parts(T42, root, "Hanbok collar");
  b.ball(0, 0, 0, r, h, d, cream, 18, 10);
  b.ball(0, 57, d * 0.67, bear ? 99 : 80, 115, bear ? 90 : 74, ivory2, 13, 9);
  const vest = parts(T42, root, bear ? "Quilted ivory baeja" : "Young master\u2019s indigo vest");
  vest.patch(40, 12, (u, t) => {
    const a = TAU22 * (u - 0.5), l = 0.9 + 0.18 * sin4(t * PI3), plo = 1 + 0.018 * cos4(a * 18) * (1 - t);
    return [r * l * plo * sin4(a), h * l * plo * cos4(a) + 12, d * ((bear ? 1.51 : 1.72) * t - 0.91) + sin4(a * 9) * 4 * (1 - t), 16777215, u, t];
  });
  vest.done({ map: maps.robes[+bear], shininess: 24, specular: 2958878 });
  let flutter = () => {
  };
  if (bear) {
    const loop = parts(T42, root, "Ribbed red wool");
    loop.patch(28, 12, (u, t, i, j) => {
      const a = u * TAU22, f = t * TAU22, depth = 33 * sin4(f);
      return [
        (104 + 24 * cos4(f)) * sin4(a),
        64 + (98 + 24 * cos4(f)) * cos4(a) + 0.48 * depth,
        183 + depth - 0.5 * (101 + 24 * cos4(f)) * cos4(a),
        j % 4 === 0 ? berry : j % 2 === 0 ? red : 12125728,
        4 * u,
        2 * t
      ];
    });
    loop.done({ map: maps.knit, bumpMap: maps.knit, bumpScale: 57e-5, specular: 1050892 });
    b.ball(-108, 21, 216, 36, 40, 31, red, 10, 8);
    const fringe = new T42.Group();
    root.add(fringe);
    fringe.position.set(-107, 21, 217);
    const scarf = parts(T42, fringe, "Woollen fringe");
    for (const k of [0, 1]) {
      const p = (u, t) => [
        -38 * sin4(t * 2.2) - k * t * 23 + 10 * cos4(PI3 * u),
        -(150 - 53 * k) * t + 8 * sin4(PI3 * u),
        -106 * t * k + 33 * (u - 0.5) + 15 * sin4(t * 6)
      ];
      scarf.patch(8, 10, (u, t, i, j) => [...p(u, t), j === 8 || j === 10 ? rug : i % 2 ? red : berry, t, 0.6 * u]);
      for (let i = 0; i < 8; i++) {
        const a = p(i / 7, 1);
        scarf.rod(a, [a[0] - R() * 9, a[1] - R() * 12 - 13, a[2] + 6], 2.4, berry, 1.3);
      }
    }
    scarf.done({ map: maps.knit, specular: 525572 });
    flutter = (phase, effort, t) => {
      fringe.rotation.x = 0.063 * sin4(t * 3.1) + effort * (0.36 + 0.16 * cos4(2 * phase - 0.71));
      fringe.rotation.z = -0.084 - 0.075 * sin4(t * 2) - 0.13 * effort * sin4(phase - 0.24);
    };
  } else {
    b.ball(0, 5, 145, 86, 91, 60, silk2, 15, 9);
    for (const s of pair) {
      b.patch(3, 6, (u, t) => [s * (73 - 81 * t + (u - 0.5) * 26), 80 - 71 * t - (u - 0.5) * 17, 166 + 43 * sin4(t * PI3 * 0.5) + s * 2, u < 0.2 ? gold3 : pearl]);
      b.patch(6, 4, (u, t) => [s * (42 * t + 3), 3 + 6 * t + (7 + 7 * t) * sin4(TAU22 * u), 214 + 5 * cos4(TAU22 * u), u > 0.5 ? blue : ice], true);
      b.rod([s * 8, 0, 212], [s * 43, -24, 211], 4, ice, 7);
    }
    b.ball(0, 2, 221, 9, 10, 9, jade, 9, 6);
    const num2 = parts(T42, root, "037");
    num2.patch(10, 1, (u, t) => [(u - 0.5) * 133, -77 + t * 57, 219 - 9 * (2 * u - 1) ** 2 - 10 * t, 16777215, u, t]);
    num2.done({ map: maps.badge }, true);
  }
  b.done({ emissive: bear ? 1180419 : 920585 });
  return flutter;
}
function leg(T42, frame, sign, front, bear, R) {
  const thigh = new T42.Group(), ankle = new T42.Group();
  frame.add(thigh, ankle);
  const b = parts(T42, thigh, "Sleeve and leg"), paw = parts(T42, ankle, "Paw");
  const size = bear ? 1.32 : 1;
  b.ball(0, -24, 0, 44 * size, 49 * size, 45 * size, cream, 11, 8);
  b.patch(12, 8, (u, t) => {
    const l = size * (28 + t * 14 + (front ? 5 : 9) * sin4(t * PI3) - 4 * sin4(TAU22 * t)), a = TAU22 * u;
    return [
      l * sin4(a),
      t * 172 - 184,
      l * cos4(a) + (front ? -1 : 1) * 15 * sin4(PI3 * t),
      t < 0.22 ? cream : t < 0.25 ? ivory2 : t < 0.3 && !bear ? gold3 : t < 0.48 ? ivory2 : cream
    ];
  }, true);
  const sleeve = b.done({ emissive: 1380364, map: textures(T42).coats[+bear] }).geometry.attributes;
  const knee = sleeve.position;
  if (sleeve.uv) for (let i = 0; i < knee.count; i++) {
    const a = Math.atan2(knee.getX(i), knee.getZ(i));
    sleeve.uv.setXY(i, 0.17 + 0.048 * a, 0.81 + 38e-4 * knee.getY(i));
  }
  const initial = knee.array.slice(), bend = new Float32Array(knee.count);
  for (let i = 0; i < knee.count; i++) {
    const u = min22(1, max22(0, -initial[3 * i + 1] / 184));
    bend[i] = sin4(PI3 * u) ** 2 * (front ? -1 : 1) * (0.75 + 0.36 * cos4(TAU22 * u));
  }
  paw.ball(0, 0, 6, 33 * size, 26 * size, 40 * size, cream, 10, 7);
  for (const d of [-1, 0, 1]) {
    paw.ball(d * 18 * size, -8 * size, (31 - 4 * abs2(d)) * size, 13 * size, 15 * size, 18 * size, pearl, 7, 4);
    if (bear) paw.rod([d * 18 * size, -9 * size, (47 - 4 * abs2(d)) * size], [d * 18 * size, -14 * size, (53 - 4 * abs2(d)) * size], 2.8, shade2, 0.8);
  }
  fluff(paw, R, 0, 0, 10, 33 * size, 26 * size, 39 * size, 54, 5);
  paw.done({ emissive: 1512465 });
  const contact = new T42.Mesh(new T42.PlaneGeometry(135 * size, 162 * size), new T42.MeshBasicMaterial({
    map: textures(T42).shadows,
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
  const down = new T42.Vector3(0, -1, 0), axis = new T42.Vector3();
  return (phase, stride, duty, trot, offset, sway) => {
    const cycle = phase / TAU22 + (sign < 0 ? 0.5 : 0) + (front ? 0 : 0.235 + 0.25 * trot);
    const f = cycle - Math.floor(cycle);
    const u = max22(0, (f - duty) / (1 - duty)), rise = sin4(PI3 * u) ** 2;
    const travel = stride * (0.5 * duty - f + u * u * (3 - 2 * u));
    const lift = rise * stride * (front ? 0.112 : 0.102);
    ankle.position.set(x + sign * lift * 0.16, 26 * size + lift, z + travel);
    contact.position.set(x, 4.5, z + travel + 6);
    contact.material.opacity = 0.68 - 0.49 * rise * min22(1, stride / 180);
    ankle.rotation.x = 0.012 * lift * cos4(PI3 * u);
    thigh.position.set(x + (front ? sway : -sway), offset - 8, z + travel * 0.15);
    axis.subVectors(ankle.position, thigh.position);
    thigh.scale.y = axis.length() / 181;
    thigh.quaternion.setFromUnitVectors(down, axis.normalize());
    for (let i = 0; i < knee.count; i++) knee.array[3 * i + 2] = initial[3 * i + 2] + bend[i] * lift * 1.47;
    knee.needsUpdate = true;
  };
}
function makePet(T42, kind = "maru") {
  const bear = kind === "bear", actor = new T42.Group(), frame = new T42.Group(), body = new T42.Group(), head = new T42.Group(), tail = new T42.Group();
  actor.name = bear ? "Kkubeogi" : "Maru 037";
  const size = bear ? 1.82 : 1.02;
  frame.scale.setScalar(1e-3 * size);
  actor.add(frame);
  frame.add(body);
  body.add(head, tail);
  let seed = 37;
  const R = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const maps = textures(T42);
  const blink = face(T42, head, bear, R), flutter = outfit(T42, body, bear, R, maps);
  const end = parts(T42, tail, "Tail");
  if (bear) end.ball(0, 0, 0, 32, 37, 36, cream);
  else {
    end.patch(14, 12, (u, t) => {
      const r = 11 + 23 * sin4(PI3 * t) ** 0.7, a = TAU22 * u, q = t * PI3;
      return [sin4(a) * r, 78 - 78 * cos4(q) + cos4(a) * r * cos4(q), -62 * sin4(q) + cos4(a) * r * sin4(q) + 50 * t, cream];
    }, true);
    end.ball(0, 143, 58, 29, 26, 40, pearl, 10, 6);
    fluff(end, R, 0, 143, 58, 29, 26, 40, 122, 9);
  }
  tail.position.set(0, 10, bear ? -260 : -170);
  end.done({ emissive: 1578770 });
  const legs = pair.flatMap((s) => [true, false].map((f) => leg(T42, frame, s, f, bear, R)));
  const plane = new T42.Mesh(new T42.PlaneGeometry(bear ? 620 : 417, bear ? 900 : 660), new T42.MeshBasicMaterial({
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
    const w = min22(2.9, abs2(speed) / size), trot = min22(1, max22(0, (w - 0.39) / 0.65));
    const f = w < 0.018 ? 0 : min22(3.48, 0.64 + 1.42 * w + 0.29 * trot), effort = min22(1, w / 1.34);
    const dt = t - last;
    if (dt < 0 || dt > 0.45) phase = t * TAU22 * f;
    else phase += TAU22 * dt * (v + f) * 0.5;
    last = t;
    v = f;
    const duty = 0.616 - 0.201 * trot, stride = f ? min22(552, 1e3 * w / f) : 0;
    const bob = cos4(phase * 2 - 0.06), sway = sin4(phase) * stride * (bear ? 0.041 : 0.014);
    const offset = (bear ? 251 : 216) + (0.35 + 0.65 * bob) * stride * (bear ? 0.024 : 0.043) + sin4(t * 3) * 1.7;
    body.position.set(sway, offset, 0);
    body.rotation.z = stride * (bear ? 24e-5 : 71e-6) * sin4(phase);
    body.rotation.y = stride * 114e-6 * cos4(phase);
    body.rotation.x = 0.027 * effort * sin4(phase * 2 + 0.28);
    const look = sin4(t * 1.38) * 0.13 + 0.33 * sin4(t * 0.68) ** 7;
    head.position.set(-sway * 0.58, (bear ? 103 : 144) - 9e-3 * stride * cos4(phase * 2 + 0.21), bear ? 257 : 166);
    head.rotation.set(
      -0.062 + 0.07 * sin4(t * 2.12) + effort * 0.055 * cos4(phase * 2 - 0.48),
      look - body.rotation.y * 0.48,
      0.046 * sin4(t * 1.68) - 0.142 * sin4(t * 0.71) ** 7 - body.rotation.z * 0.7,
      "YXZ"
    );
    tail.rotation.z = sin4(t * (bear ? 4.8 : 9.7)) * (bear ? 0.14 : 0.41 + 0.17 * cos4(t * 1.9));
    tail.rotation.y = sin4(t * 9.7 + 0.23) * 0.41;
    blink(t);
    flutter(phase, effort, t);
    for (const walk of legs) walk(phase, stride, duty, trot, offset, sway);
  }
  move(0, 0);
  return { actor, move };
}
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
function grain(T42) {
  if (finGrain.has(T42)) return finGrain.get(T42);
  const n = 128, p = new Uint8Array(n * n * 4);
  let seed = 295;
  for (let i = 0; i < p.length; i += 4) {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    const light = 209 + (seed >>> 27) + 8 * sin5((i >> 2) * 0.11 + (i >> 9) * 0.14) + (seed % 37 === 0 ? 19 : 0);
    p[i] = p[i + 1] = p[i + 2] = min3(255, light);
    p[i + 3] = 255;
  }
  const map = new T42.DataTexture(p, n, n);
  map.wrapS = map.wrapT = T42.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T42.LinearMipmapLinearFilter;
  map.magFilter = T42.LinearFilter;
  map.needsUpdate = true;
  finGrain.set(T42, map);
  return map;
}
function skin(T42, ink3) {
  let pair2 = skins.get(T42);
  if (!pair2) {
    pair2 = [];
    skins.set(T42, pair2);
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
      const lateral = 7.3 * Math.exp(-(((h - 0.135 - 0.032 * sin5(s * 7)) * 37) ** 2)) * ease((s - 0.21) * 9);
      const ridge = 4.7 * sin5(15 * h + 2.4 * s + noise(x * 0.01, z * 0.06)) * (1 - Math.abs(h)) * ease((s - 0.21) * 13);
      let rough = 15 * noise(x * 0.026, z * 0.15) + 18 * noise(x * 0.109, z * 0.81) + 9 * noise(x * 0.33, z * 1.42) + (rnd() - 0.5) * 19 + lateral + ridge;
      if (rnd() < 0.017) rough += 30 * (rnd() - 0.12);
      if (s < 0.145 && h < 0.2 && h > -0.32 && rnd() < 0.082) rough -= 36;
      for (let k = 0; k < 3; k++) {
        const top = back[k] + (side[k] - back[k]) * lev;
        bytes[n++] = min3(255, max3(0, top + (belly[k] - top) * light + rough * (1 - light * 0.58)));
      }
      bytes[n++] = 255;
    }
  }
  const t = new T42.DataTexture(bytes, W, H);
  t.colorSpace = T42.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = T42.LinearMipmapLinearFilter;
  t.magFilter = T42.LinearFilter;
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
function makeShark(T42, kind = "ink") {
  const ink3 = kind !== "silver", actor = new T42.Group(), len = ink3 ? 3.4 : 3.1, scale = len / 3.4, girth = ink3 ? 1 : 0.925;
  actor.name = ink3 ? "Ink" : "Silver";
  const C = (h) => new T42.Color(h);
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
      const g = new T42.BufferGeometry();
      g.setAttribute("position", new T42.Float32BufferAttribute(xyz, 3));
      g.setAttribute("color", new T42.Float32BufferAttribute(rgb, 3));
      if (material.map) g.setAttribute("uv", new T42.Float32BufferAttribute(uv, 2));
      g.setIndex(ix);
      g.computeVertexNormals();
      const mesh = new T42.Mesh(g, material);
      mesh.name = label;
      actor.add(mesh);
      const pos = g.attributes.position, nor = g.attributes.normal;
      pos.setUsage(T42.DynamicDrawUsage);
      nor.setUsage(T42.DynamicDrawUsage);
      g.boundingSphere = new T42.Sphere(new T42.Vector3(), len * 0.61);
      pieces.push({ pos, nor, original: pos.array.slice(), normal: nor.array.slice(), wing: Float32Array.from(wing) });
      return g;
    }
    return { vertex, connect, build, ix };
  }
  const skinMat = new T42.MeshStandardMaterial({ map: skin(T42, ink3), roughness: 0.39, metalness: 0.016, envMapIntensity: 0.92, vertexColors: true });
  const body = batch2("Countershaded body", skinMat);
  const fins = batch2("Swept fins", new T42.MeshStandardMaterial({ map: grain(T42), roughness: 0.415, metalness: 0.015, vertexColors: true, envMapIntensity: 1.02 }));
  const face2 = batch2("Gills and jaw", new T42.MeshStandardMaterial({ roughness: 0.49, vertexColors: true, side: T42.DoubleSide }));
  const eyes = batch2("Eyes", new T42.MeshStandardMaterial({ roughness: 0.15, metalness: 0.07, envMapIntensity: 1.5, vertexColors: true, side: T42.DoubleSide }));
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
      ring.push(body.vertex(surface2(s, a), new T42.Color(occ, occ, occ), s / 0.888, j / 32));
    }
    if (prev) body.connect(prev, ring, false, false);
    prev = ring;
  }
  const hullGeo = body.build();
  const norms = hullGeo.attributes.normal, vec2 = new T42.Vector3(), v2 = new T42.Vector3();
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
  let phase = initial, lastTime, previousYaw = 0, turn = 0, load = 0.6;
  for (const p of pieces) {
    const count = p.wing.length;
    p.cells = new Uint8Array(count);
    p.blend = new Float32Array(count);
    p.finBend = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const u = max3(0, min3(N - 1e-6, (0.5 - p.original[i * 3 + 2] / len) * N));
      p.cells[i] = u | 0;
      p.blend[i] = u - (u | 0);
      p.finBend[i] = ease((u / N - 0.889) / 0.11) * p.original[i * 3 + 1];
    }
  }
  function move(t, speed = 1.5) {
    const dt = t - lastTime, yaw = actor.rotation.y, effort = clamp(abs3(speed) / 3.2);
    const fresh = lastTime == null || dt < 0 || dt > 0.55;
    if (fresh) {
      turn = 0;
      load = effort;
    } else if (dt > 0) {
      const d = yaw - previousYaw, vel = Math.atan2(sin5(d), cos5(d)) / dt;
      turn += (max3(-1, min3(1, vel * 0.58)) - turn) * (1 - Math.exp(-dt * 4.65));
      load += (effort - load) * (1 - Math.exp(-dt * 3.3));
    }
    const omega = TAU3 * ((ink3 ? 0.326 : 0.382) + 0.584 * load);
    if (fresh) phase = initial + omega * t;
    else phase += dt * omega * (1 + 0.056 * sin5(t * 0.94 + initial));
    previousYaw = yaw;
    lastTime = t;
    const glide = 0.33 * ease((sin5(t * 1.31 + initial) - 0.51) * 2.04);
    const amp = (0.46 + 0.66 * load) * (1 - glide), sweep = 0.088 * amp * sin5(phase - 6.44);
    const finLift = 0.72 * sin5(t * 1.22 + initial) + 0.33 * sin5(phase + 0.52) - 0.32 * load;
    const finTrim = turn * 0.68 + 0.16 * sin5(t * 1.53);
    const roll = 0.028 * sin5(phase - 0.15) + 9e-3 * sin5(t * 0.87), cr = cos5(roll), sr = sin5(roll);
    for (let i = 0; i <= N; i++) {
      const s = i / N, h = clamp((s - 0.25) / 0.75);
      const stroke = phase - 6.25 * h;
      const wave = (0.019 + 0.84 * h * h) * (sin5(stroke) + 0.062 * sin5(2 * stroke + 0.92));
      const angle = amp * (0.039 * cos5(phase + 1.76) * max3(0, 1 - s * 2.8) + wave) + turn * (0.52 * h - 0.057);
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
    for (const { pos, nor, original: p, normal: n, wing, cells, blend, finBend } of pieces) {
      const a = pos.array, b = nor.array;
      for (let i = 0, j = 0; j < a.length; i++, j += 3) {
        const k = cells[i], v = blend[i], w = 1 - v;
        const s = sn[k] * w + sn[k + 1] * v, c = cs[k] * w + cs[k + 1] * v;
        const x = p[j] + sweep * finBend[i], y = p[j + 1] + wing[i] * (finLift + (x > 0 ? finTrim : -finTrim)), xx = X[k] * w + X[k + 1] * v + c * x;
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
  function meet(id, cam, constrain2) {
    const o = byId.get(id);
    if (!o) return;
    const q = o.actor.position;
    const range = (o.fish ? 4.44 : o.pet ? id === "maru" ? 1.38 : 1.93 : id === "guard" ? 3.21 : 2.35) * max4(0.94, min4(1.38, 0.53 / cam.aspect));
    const targetY = q.y + (o.fish ? 0 : o.pet ? id === "maru" ? 0.32 : 0.49 : id === "guard" ? 1.292 : 1.018);
    let best = null, cost = 1e6;
    for (const off of [0, 0.37, -0.37, 0.81, -0.81, 1.26, -1.26, 1.58, -1.58, 2, -2, 2.65, -2.65, PI5]) {
      const yaw = o.yaw + off, eye = vec(q.x + range * sin6(yaw), 0, q.z + range * cos6(yaw));
      constrain2(eye, st);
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

// web/public/hanbok/city/study/town.en.js?v=winter27a
var SUN_IN_SKY = new THREE4.Vector3(-30, 23.3, -380).normalize();
var SKY_TURN = 0.055;
var FOG = "#8298aa";
var FONTS = [["DM Serif Display", "dmserif", {}], ["Bebas Neue", "bebas", {}], ["Pacifico", "pacifico", {}], ["Manrope", "manrope", { weight: "200 800" }]];
async function createTown(o) {
  const canvas3 = o.canvas, lite = !!o.lite, reduced = !!o.reduced, base = o.base || "./", V2 = o.version ? "?v=" + o.version : "";
  const progress = o.onProgress || (() => {
  }), onNear = o.onNear || (() => {
  }), onHover = o.onHover || (() => {
  }), onArrive = o.onArrive || (() => {
  });
  let disposed = false;
  const listeners = [];
  const on = (t, ev, fn, opt) => {
    t.addEventListener(ev, fn, opt);
    listeners.push(() => t.removeEventListener(ev, fn, opt));
  };
  const soft = o.soft, renderer = soft ? null : new THREE4.WebGLRenderer({ canvas: canvas3, antialias: !!o.antialias, powerPreference: "high-performance", stencil: false });
  let dpr = Math.min(window.devicePixelRatio || 1, lite || o.phone ? 1.5 : 1.75);
  if (!soft) {
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE4.SRGBColorSpace;
    renderer.toneMapping = THREE4.AgXToneMapping;
    renderer.toneMappingExposure = 1.20;
    renderer.shadowMap.enabled = !lite;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.shadowMap.type = THREE4.PCFSoftShadowMap;
  }
  const scene = new THREE4.Scene();
  scene.background = new THREE4.Color(FOG);
  scene.fog = new THREE4.FogExp2(FOG, 62e-4);
  const camera = new THREE4.PerspectiveCamera(66, 1, 0.08, 900);
  camera.rotation.order = "YXZ";
  let post = !lite && o.post !== false ? makePost(renderer) : null;
  if (!soft) on(canvas3, "webglcontextlost", (e) => {
    e.preventDefault();
    if (!disposed && o.onLost) o.onLost();
  });
  progress(0.02);
  const fontsReady = Promise.race([Promise.all(FONTS.map(([fam, file, d]) => {
    try {
      const f = new FontFace(fam, `url(${base}fonts/${file}.woff2${V2})`, d);
      document.fonts.add(f);
      return f.load().catch(() => null);
    } catch (e) {
      return null;
    }
  })), new Promise((r) => setTimeout(r, 4e3))]);
  const manager = new THREE4.LoadingManager(), loaded = new Promise((r) => {
    manager.onLoad = r;
  });
  manager.onProgress = (u, n, t) => progress(0.05 + 0.75 * n / t);
  const tl = new THREE4.TextureLoader(manager), aniso = soft ? 1 : Math.min(lite ? 8 : 8, renderer.capabilities.getMaxAnisotropy());
  const tex = (name, srgb = true) => {
    const t = tl.load(`${base}tex/${name}.webp${V2}`);
    t.wrapS = t.wrapT = THREE4.RepeatWrapping;
    t.anisotropy = aniso;
    if (srgb) t.colorSpace = THREE4.SRGBColorSpace;
    return t;
  };
  const T5 = { glacier: tex("glacier27"), brick: tex("brick"), stonewall: tex("stonewall"), rooftile: tex("rooftile"), planks: tex("planks"), cobble: tex("cobble"), brickN: lite ? null : tex("brick_nor", false), cobbleN: soft ? null : tex("cobble_nor", false) };
  const sky = polarSky(lite);
  scene.background = sky;
  scene.backgroundRotation.y = SKY_TURN;
  scene.environmentRotation.y = SKY_TURN;
  if (!soft) {
    const pm = new THREE4.PMREMGenerator(renderer);
    scene.environment = pm.fromCubemap(sky).texture;
    scene.environmentIntensity = 0.57;
    pm.dispose();
  }
  await Promise.all([fontsReady, loaded]);
  if (!T5.glacier.image) T5.glacier = T5.stonewall;
  T5.flag = flagTex();
  T5.grain = grainTex();
  T5.flag.anisotropy = T5.grain.anisotropy = aniso;
  const M = makeMats(T5, lite), S = makeShared(M, lite);
  S.v = V2;
  const st = buildStreet({ scene, M, S, T: T5, projects: o.projects, street: o.street, lite }), sites = st.sites, hits = sites.map((s) => s.hit);
  if (o.xmas) {
    try {
      const { addTree } = await import("./xmas.js");
      addTree(scene, st.plaza, lite);
    } catch (e) {
      console.warn("xmas tree", e);
    }
  }
  progress(0.92);
  const sunFlat = SUN_IN_SKY.clone().applyAxisAngle(new THREE4.Vector3(0, 1, 0), SKY_TURN).setY(0).normalize(), elev = 0.4;
  const sunDir = new THREE4.Vector3(sunFlat.x * Math.cos(elev), Math.sin(elev), sunFlat.z * Math.cos(elev));
  scene.add(new THREE4.HemisphereLight("#e2ebf6", "#9daab7", 0.82));
  const mid = new THREE4.Vector3(0, 0, (APRON - st.len - st.plaza.r * 2) / 2);
  const sun = new THREE4.DirectionalLight("#ffdfb4", 1.05);
  sun.position.copy(mid).addScaledVector(sunDir, 140);
  sun.target.position.copy(mid);
  scene.add(sun, sun.target);
  const fill = new THREE4.DirectionalLight("#c8d8e7", 0.46);
  fill.position.set(-sunFlat.x * 60 + 20, 55, -sunFlat.z * 60);
  scene.add(fill);
  if (!lite) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(o.phone ? 1536 : 2048, o.phone ? 1536 : 2048);
    sun.shadow.bias = -4e-4;
    sun.shadow.normalBias = 0.05;
    sun.updateMatrixWorld();
    sun.target.updateMatrixWorld();
    const view = new THREE4.Matrix4().lookAt(sun.position, mid, new THREE4.Vector3(0, 1, 0)).setPosition(sun.position).invert(), b = new THREE4.Box3(), v = new THREE4.Vector3(), x = 46, z0 = APRON + 3, z1 = -st.len - st.plaza.r * 2 - 2;
    for (const cx of [-x, x]) for (const cy of [0, 15]) for (const cz of [z0, z1]) b.expandByPoint(v.set(cx, cy, cz).applyMatrix4(view));
    const c = sun.shadow.camera;
    c.left = b.min.x;
    c.right = b.max.x;
    c.bottom = b.min.y;
    c.top = b.max.y;
    c.near = Math.max(1, -b.max.z - 5);
    c.far = -b.min.z + 5;
    c.updateProjectionMatrix();
  }
  const hp = new Float32Array(st.halos.length * 3), hs = new Float32Array(st.halos.length);
  st.halos.forEach((h, i) => {
    hp.set([h[0], h[1], h[2]], i * 3);
    hs[i] = h[3];
  });
  const hg = new THREE4.BufferGeometry();
  hg.setAttribute("position", new THREE4.BufferAttribute(hp, 3));
  hg.setAttribute("size", new THREE4.BufferAttribute(hs, 1));
  const haloM = new THREE4.ShaderMaterial({
    uniforms: { map: { value: glowTex() }, scale: { value: 500 }, tint: { value: new THREE4.Color("#f4d6a7").multiplyScalar(post ? 0.67 : 0.45) } },
    transparent: true,
    depthWrite: false,
    blending: THREE4.AdditiveBlending,
    vertexShader: "attribute float size; uniform float scale; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(size * scale / -mv.z, 420.0); }",
    fragmentShader: "uniform sampler2D map; uniform vec3 tint; void main(){ gl_FragColor = vec4(tint, 1.0) * texture2D(map, gl_PointCoord).a; }"
  });
  const halos = new THREE4.Points(hg, haloM);
  halos.frustumCulled = false;
  halos.renderOrder = 4;
  scene.add(halos);
  const player = { pos: new THREE4.Vector3(st.spawn.x, 0, st.spawn.z), yaw: st.spawn.yaw, pitch: 0 }, keys = {}, vel = new THREE4.Vector2(), stick = { x: 0, y: 0 };
  let selected = null, sleeping = false, started = false, auto = null, face2 = null, near = null, hover = null, bob = 0, stuck = 0, idle = 0, look = null;
  const isTyping = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  on(window, "keydown", (e) => {
    if (!started || sleeping || isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (started && ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
      auto = null;
      face2 = null;
      force = 2;
      if (k.startsWith("arrow")) e.preventDefault();
    }
  });
  on(window, "keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
  });
  on(window, "blur", () => {
    for (const k in keys) keys[k] = false;
  });
  const ray = new THREE4.Raycaster(), ndc = new THREE4.Vector2();
  const pick = (cx, cy) => {
    const r = canvas3.getBoundingClientRect();
    ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(hits, false)[0];
    return h ? h.object.userData.site : null;
  };
  on(canvas3, "pointerdown", (e) => {
    if (!started) return;
    look = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    try {
      canvas3.setPointerCapture(e.pointerId);
    } catch (err) {
    }
    canvas3.classList.add("grabbing");
  });
  on(canvas3, "pointermove", (e) => {
    if (!look || e.pointerId !== look.id) {
      if (started && e.pointerType === "mouse") {
        const s = pick(e.clientX, e.clientY);
        if (s !== hover) {
          hover = s;
          canvas3.style.cursor = s ? "pointer" : "";
          onHover(s);
        }
      }
      return;
    }
    const dx = e.clientX - look.x, dy = e.clientY - look.y;
    look.x = e.clientX;
    look.y = e.clientY;
    look.moved += Math.abs(dx) + Math.abs(dy);
    if (look.moved > 6) {
      face2 = null;
      auto = null;
      hover = null;
      onHover(null);
    }
    const k = e.pointerType === "touch" ? 58e-4 : 42e-4;
    player.yaw -= dx * k;
    player.pitch = Math.max(-1.1, Math.min(1.1, player.pitch - dy * k));
  });
  const endLook = (e) => {
    if (!look || e.pointerId !== look.id) return;
    canvas3.classList.remove("grabbing");
    if (look.moved < 8 && e.type === "pointerup") {
      onHover(null);
      const s = pick(e.clientX, e.clientY);
      if (s) walkTo(s);
      else if (ray.ray.direction.y < -0.06) {
        const v = ray.ray.at(-1.66 / ray.ray.direction.y, new THREE4.Vector3());
        if (v.distanceTo(player.pos) < 29) {
          constrain(v, st);
          walkTo({ doorW: v, yaw: player.yaw, pitch: 0.055, ground: true });
        }
      }
    }
    look = null;
  };
  on(canvas3, "pointerleave", () => {
    hover = null;
    onHover(null);
  });
  on(canvas3, "pointerup", endLook);
  on(canvas3, "pointercancel", endLook);
  st.gate = { doorW: new THREE4.Vector3(0, 0, st.spawn.z), yaw: 0, pitch: 0.085, ground: true };
  st.center = { doorW: new THREE4.Vector3(0, 0, st.plaza.z + 6.6), yaw: 0, pitch: 0.12, ground: true };
  for (const [name, side] of [["west", -1], ["east", 1]]) {
    st[name] = { doorW: new THREE4.Vector3(side * 13.4, 0, st.plaza.z), yaw: -side * Math.PI / 2, pitch: 0.115, ground: true };
  }
  st.sunset = { doorW: new THREE4.Vector3(0, 0, st.plaza.z - 6), yaw: 0.132, pitch: 0.075, ground: true };
  const siteOf = (q) => (typeof q === "number" ? sites[q] : typeof q === "string" ? sites.find((s) => s.slug === q) : q) || null;
  function placeAt(s) {
    selected = s.project ? s : null;
    player.pos.copy(s.approach || s.doorW);
    player.yaw = s.yaw;
    player.pitch = s.pitch ?? 0.265;
    vel.set(0, 0);
    auto = null;
    face2 = null;
  }
  function walkTo(q) {
    const s = siteOf(q);
    if (!s) return false;
    if (reduced) {
      placeAt(s);
      onArrive(s);
      resume();
      return true;
    }
    force = 2;
    selected = null;
    const path = route(player.pos, s.approach || s.doorW, st.plaza);
    auto = { site: s, path, k: 0 };
    face2 = null;
    stuck = 0;
    return true;
  }
  const lerpAngle = (a, b, t) => a + (((b - a) % 6.2832 + 9.4248) % 6.2832 - 3.1416) * t;
  function step(dt) {
    let f = 0, sd = 0, speed = 4.3;
    if (started) {
      f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) + stick.y;
      sd = (keys.d ? 1 : 0) - (keys.a ? 1 : 0) + stick.x * 0.8;
      const turn = (keys.arrowleft ? 1 : 0) - (keys.arrowright ? 1 : 0);
      if (turn) player.yaw += turn * 2 * dt;
      if (keys.shift) speed = 7;
      if ((f || sd) && auto) auto = null;
    }
    let wx = 0, wz = 0;
    if (auto) {
      const t = auto.path[auto.k], dx = t.x - player.pos.x, dz = t.z - player.pos.z, dist = Math.hypot(dx, dz), last2 = auto.k === auto.path.length - 1;
      if (dist < (last2 ? 0.16 : 0.5)) {
        if (last2) {
          const s = auto.site;
          auto = null;
          selected = s.project ? s : null;
          player.pos.copy(s.approach || s.doorW);
          vel.set(0, 0);
          face2 = { yaw: s.yaw, pitch: s.pitch ?? 0.265, t: 0 };
          onArrive(s);
        } else auto.k++;
      } else {
        const sp = Math.min(9.2, Math.max(2.35, dist * 3.6), 4.6 + dist * 0.23);
        wx = dx / dist * sp;
        wz = dz / dist * sp;
        if (dist > 0.9 && (!last2 || dist > 3)) player.yaw = lerpAngle(player.yaw, Math.atan2(-dx, -dz), 1 - Math.exp(-dt * 5));
        player.pitch += (0.08 - player.pitch) * (1 - Math.exp(-dt * 3));
      }
    } else {
      const m = Math.hypot(f, sd);
      if (m > 1) {
        f /= m;
        sd /= m;
      }
      const sn = Math.sin(player.yaw), cs = Math.cos(player.yaw);
      wx = (-sn * f + cs * sd) * speed;
      wz = (-cs * f - sn * sd) * speed;
    }
    const k = 1 - Math.exp(-dt * (auto ? 14 : 9));
    vel.x += (wx - vel.x) * k;
    vel.y += (wz - vel.y) * k;
    const before = player.pos.clone();
    player.pos.x += vel.x * dt;
    player.pos.z += vel.y * dt;
    constrain(player.pos, st);
    const moved = before.distanceTo(player.pos), walking = moved > 4e-3;
    if (auto) {
      stuck = moved < 0.01 ? stuck + dt : 0;
      if (stuck > 1.4) {
        const s = auto.site;
        placeAt(s);
        onArrive(s);
      }
    }
    if (face2) {
      face2.t += dt;
      const e = 1 - Math.exp(-dt * 5);
      player.yaw = lerpAngle(player.yaw, face2.yaw, e);
      player.pitch += (face2.pitch - player.pitch) * e;
      if (face2.t > 1.4) face2 = null;
    }
    if (walking && !reduced) bob += moved * 1.75;
    let best = null, bd = 2.55;
    if (started && !auto) for (const s of sites) {
      const d = Math.hypot(s.doorW.x - player.pos.x, s.doorW.z - player.pos.z) - (s === near ? 0.6 : 0);
      if (d < bd) {
        bd = d;
        best = s;
      }
    }
    if (selected && (player.pos.distanceTo(selected.approach) > 1.12 || !face2 && Math.cos(player.yaw - selected.yaw) < 0.22)) selected = null;
    if (selected) best = selected;
    if (best !== near) {
      near = best;
      onNear(best);
    }
    if (!started) {
      camera.position.set(0, 1.73, camera.aspect < 1.16 ? 12.25 : 9.4);
      camera.rotation.set(0.087, 0, 0);
    } else {
      camera.position.set(player.pos.x, 1.66 + (reduced ? 0 : Math.sin(bob * 3.6) * 0.028), player.pos.z);
      camera.rotation.set(player.pitch, player.yaw, 0);
    }
    camera.updateMatrixWorld();
  }
  let force = 3, raf = 0, last = 0, seen = "", sharpen = false, slow = 0;
  let cpu = null, sim = 0, lastLife = -1;
  const residents = createResidents(st, soft);
  let refreshView = true;
  function resize() {
    const w = canvas3.clientWidth, h = canvas3.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.fov = w < h ? Math.min(91, 75 + (1 - w / h) * 27) : Math.max(49, 74 - 9 * (w / h - 1));
    camera.updateProjectionMatrix();
    if (renderer) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      if (post) post.setSize();
      haloM.uniforms.scale.value = h * dpr * 0.5 / Math.tan(camera.fov * Math.PI / 360);
    }
    refreshView = true;
    force = 3;
  }
  const ro = new ResizeObserver(() => {
    resize();
    resume();
  });
  resize();
  function frame(now) {
    raf = 0;
    if (disposed || sleeping || document.hidden || !cpu && !renderer) return;
    const dt = last ? Math.min(soft ? 0.21 : 0.115, Math.max(1e-3, (now - last) / 1e3)) : 0.016;
    last = now;
    const count = Math.ceil(dt / 0.033);
    for (let j = 0; j < count; j++) step(dt / count);
    const view = [...camera.position, camera.rotation.x, camera.rotation.y].map((x) => x.toFixed(4)).join("/");
    const moved = view !== seen;
    const changed = moved || force > 0 || sharpen || refreshView;
    if (started && !reduced) sim += dt;
    const interval = soft ? 0.089 : o.phone ? 0.039 : 0.032;
    const due = started && (lastLife < 0 || sim - lastLife >= interval);
    let animated = false;
    if (changed || due) {
      animated = residents.advance(sim, camera, lastLife < 0 ? 0.05 : Math.max(1e-3, sim - lastLife));
      lastLife = sim;
    }
    if (changed || animated) {
      const still = !started || !moved && force <= 1;
      if (cpu) {
        cpu.render(camera, still, residents.scene, changed);
        sharpen = !still;
      } else if (post) post.render(scene, camera, residents.scene, changed);
      else {
        renderer.render(scene, camera);
        renderer.autoClear = false;
        renderer.render(residents.scene, camera);
        renderer.autoClear = true;
      }
      refreshView = false;
      if (started && moved && dt > 0.046 && ++slow > 35 && dpr > 1) {
        slow = 0;
        dpr = Math.max(1, dpr - 0.3);
        resize();
      }
      seen = view;
      if (force > 0) force--;
      if (changed) o.onView?.(player, st, camera, auto?.site, near);
    }
    if (started || force > 0 || sharpen) raf = requestAnimationFrame(frame);
  }
  function resume() {
    force = 2;
    last = 0;
    if (!raf && !sleeping && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function rest() {
    vel.set(0, 0);
    stick.x = stick.y = 0;
    look = null;
    for (const k in keys) keys[k] = false;
    last = 0;
  }
  on(document, "visibilitychange", () => {
    if (document.hidden) rest();
    else resume();
  });
  on(window, "blur", rest);
  await Promise.all(sites.map((s) => s.picture.userData.ready));
  if (soft) {
    const { createCanvasRenderer } = await import("./canvas.js?v=winter27a");
    cpu = createCanvasRenderer(canvas3, sky, st, scene, SKY_TURN);
  } else renderer.compile(scene, camera);
  ro.observe(canvas3);
  progress(1);
  resume();
  return {
    sites,
    street: st,
    player,
    camera,
    lite,
    get near() {
      return near;
    },
    get walking() {
      return !!auto;
    },
    enter(q) {
      sim = 0;
      lastLife = -1;
      started = true;
      rest();
      placeAt(siteOf(q) || st.gate);
      resize();
      resume();
    },
    preview() {
      started = false;
      auto = null;
      face2 = null;
      rest();
      resize();
      resume();
    },
    pause(b) {
      sleeping = b;
      rest();
      if (!b) {
        resize();
        resume();
      }
    },
    relocate(q) {
      placeAt(siteOf(q));
      onArrive(siteOf(q));
      resume();
    },
    refresh() {
      resize();
      resume();
    },
    stop() {
      auto = null;
      face2 = null;
      vel.set(0, 0);
      resume();
    },
    meet(id) {
      const spot = residents.meet(id, camera, constrain);
      if (!spot) return;
      rest();
      placeAt(spot);
      resume();
    },
    walkTo,
    setStick(x, y) {
      stick.x = x;
      stick.y = y;
      if (x || y) {
        if (auto) force = 2;
        auto = null;
        face2 = null;
      }
    },
    dispose() {
      disposed = true;
      ro.disconnect();
      cancelAnimationFrame(raf);
      listeners.forEach((f) => f());
      residents.dispose();
      post?.dispose();
      renderer?.dispose();
    }
  };
}

// web/public/hanbok/city/study/ui.en.js
import { projectsFor } from "./routes.js";
var el = (id) => document.getElementById(id + "43");
var num = (i) => String(i + 1).padStart(2, "0");
async function start(rows, orbit, onLost) {
  const projects = projectsFor(rows), d = el("town"), canvas3 = el("view"), map = el("map"), place2 = el("place"), hint = el("hint"), stick = el("stick"), stop = el("go"), card = el("site"), sun = el("sun"), marker = el("you");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const soft = !canvas3.getContext("webgl2", { antialias: matchMedia("(pointer:coarse)").matches || innerWidth < 1024, alpha: false, stencil: false, powerPreference: "high-performance" });
  const phone = matchMedia("(pointer:coarse)").matches || innerWidth < 1024;
  const lite = soft;
  const cottage = el("home"), fork = el("fork"), hud = el("hud"), hover = el("hover"), ruler = el("ruler").firstChild;
  let timer, dragId = null, visible = null, nextStop = "center";
  ruler.innerHTML = Array.from({ length: 13 }, (_, i) => "<span>" + ["N", "E", "S", "W"][i % 4] + "</span>").join("");
  const canMove = () => d.open && !document.querySelector("dialog[open]:not(#town43)");
  const showHint = (text, ms = 3200) => {
    clearTimeout(timer);
    hint.hidden = false;
    hint.textContent = text;
    if (ms) timer = setTimeout(() => hint.hidden = true, ms);
  };
  function near(s) {
    if (s === visible) return;
    for (const n of map.querySelectorAll(".here43")) n.classList.remove("here43");
    if (s) {
      const i = s.project.index;
      el("addresses").children[i].classList.add("here43");
      el("plan").querySelector('[data-door="' + i + '"]')?.classList.add("here43");
      card.querySelector("b").dataset.door = num(i);
    }
    visible = s;
    card.hidden = !s;
    d.classList.toggle("atDoor43", !!s);
    if (!s) return;
    hover.hidden = true;
    clearTimeout(timer);
    hint.hidden = true;
    const p = s.project;
    card.querySelector("img").src = p.poster;
    card.querySelector("b").textContent = p.name;
    card.querySelector("span").textContent = p.detail;
    const A = card.querySelector("a");
    if (p.play) {
      A.removeAttribute("target");
      A.href = "#";
      A.textContent = "Open the door";
      A.onclick = (e) => {
        e.preventDefault();
        town.pause(true);
        p.play();
      };
    } else {
      A.href = p.url;
      A.onclick = null;
    }
  }
  function onView(player, st2, camera, dest, current) {
    if (!d.open) return;
    const { x, z } = player.pos, dz = z - st2.plaza.z, dist = Math.hypot(x, dz);
    const title = dist < 12.6 ? dz < -4 ? "Sunset point" : "Fountain square" : x < -11 ? "West Lane" : x > 11 ? "East Lane" : z > 3.15 ? "Stone bridge" : "Main Street";
    if (place2.textContent !== title) place2.textContent = title;
    const degrees = (-player.yaw * 180 / Math.PI % 360 + 360) % 360;
    ruler.style.transform = "translate3d(" + (-4 * 66 - 33 - degrees * 66 / 90) + "px,0,0)";
    marker.style.left = X(x) + "%";
    marker.style.top = Y(dz, st2) + "%";
    marker.style.transform = "translate(-50%,-50%) rotate(" + degrees + "deg)";
    nextStop = dist < 12.6 ? dz >= -4 ? "sunset" : "gate" : "center";
    const btn = dest ? "Stop" : nextStop === "sunset" ? "To sunset point" : nextStop === "gate" ? "To the gate" : "To the square";
    if (stop.lastChild.textContent !== btn) stop.lastChild.textContent = btn;
    stop.classList.toggle("cancel43", !!dest);
    if (dest) {
      hover.hidden = true;
      const txt = dest.project?.name;
      if (txt && hint.textContent !== txt + " \xB7 on the way") showHint(txt + " \xB7 on the way", 0);
    } else if (hint.textContent.includes("on the way")) hint.hidden = true;
    const point = camera.position.clone().add(camera.position.clone().set(-13.3, 6.1, -99)).project(camera);
    sun.hidden = dist > 11.5 || dz > 2 || point.z > 1 || Math.abs(point.x) > 0.91 || Math.abs(point.y) > 0.81;
    if (!sun.hidden) {
      sun.style.left = (point.x + 1) * 50 + "%";
      sun.style.top = (1 - point.y) * 50 + "%";
    }
    if (!dest && current !== visible) near(current);
    cottage.hidden = !!dest || !!current || z < 5.1 || Math.abs(x) > 3.8;
    const offer = !dest && !current && dist < 11.1 && dz > 2.8 && Math.abs(x) < 5.5;
    fork.hidden = !offer;
    if (offer) {
      hint.hidden = hover.hidden = true;
    }
    if (!offer && !dest && !current && dist > 12.6 && hint.textContent === "Tap the sun to open the galaxy") hint.hidden = true;
  }
  function X(x) {
    return 51 + x * (x < 0 ? 1.18 : 1.32);
  }
  function Y(dz, st2) {
    const junction = -st2.plaza.z - st2.len;
    return dz < 0 ? 26 + dz * 1.5 : dz < junction ? 26 + dz * 9 / junction : dz < -st2.plaza.z ? 35 + 43 * (dz - junction) / st2.len : 78 + (dz + st2.plaza.z) * 0.58;
  }
  function onArrive(s) {
    hover.hidden = true;
    if (s.project) near(s);
    else if (s === town.street.center) hint.hidden = true;
    else if (s === town.street.sunset) showHint("Tap the sun to open the galaxy", 6e3);
  }
  function onHover(s) {
    hover.hidden = !s || !!visible || town.walking || !fork.hidden;
    if (!hover.hidden) hover.textContent = s.project.name;
  }
  const town = await createTown({
    canvas: canvas3,
    base: "./city/",
    projects,
    street: { title: "Frozen City" },
    soft,
    lite,
    phone,
    reduced,
    xmas: !!window.JUNK_XMAS,
    antialias: false,
    onView,
    onNear: near,
    onArrive,
    onHover,
    onProgress: (k) => {
      el("wait").textContent = "Lighting the lamps  " + Math.round(k * 100) + "%";
    },
    onLost
  });
  const st = town.street;
  const people = document.createElement("div");
  people.id = "people43";
  people.innerHTML = '<button type="button" id="find43" aria-expanded="false" aria-controls="locals43"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 5.6 5.6M6 13.6q4-5 8 0"/><circle cx="10" cy="8" r="2"/></svg><span></span></button><div id="locals43" hidden></div>';
  const find = people.firstChild, list = people.lastChild;
  const items = [["maru", "\uB9C8\uB8E8037", "Maru 037"], ["bear", "\uAFB8\uBC85\uC774", "Kkubeogi"], ["ink", "\uBA39\uBE5B", "Ink"], ["silver", "\uC740\uBE5B", "Silver"], ["drummer", "\uC7A5\uAD6C\uCDA4", "Drummer"], ["scholar", "\uC120\uBE44", "Scholar"], ["lady", "\uBE44\uCDE8 \uD55C\uBCF5", "Jade hanbok"], ["guard", "\uC591\uC0B0 \uB4E0 \uD638\uC704", "Guard"], ["attendant", "\uCCAD\uC0AC\uCD08\uB871", "Lantern"]];
  const loc = () => window.HWS_LANG === "ko" ? 1 : 2;
  const label = () => {
    find.lastChild.textContent = loc() === 1 ? "\uCE5C\uAD6C \uCC3E\uAE30" : "Find friends";
    for (let i = 0; i < items.length; i++) list.children[i].textContent = items[i][loc()];
  };
  const toggle = (open) => {
    find.setAttribute("aria-expanded", String(open));
    list.hidden = !open;
    if (open) label();
  };
  for (const item of items) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.resident = item[0];
    b.onclick = () => {
      toggle(false);
      town.meet(item[0]);
      hover.hidden = hint.hidden = true;
      canvas3.focus({ preventScroll: true });
    };
    list.appendChild(b);
  }
  label();
  find.onclick = () => toggle(list.hidden);
  const dismiss = (e) => {
    if (!people.contains(e.target)) toggle(false);
  };
  const escape = (e) => {
    if (e.key === "Escape" && !list.hidden) {
      toggle(false);
      e.preventDefault();
      e.stopPropagation();
      find.focus();
    }
  };
  d.addEventListener("pointerdown", dismiss);
  d.addEventListener("keydown", escape, true);
  d.addEventListener("close", () => toggle(false));
  hud.append(people);
  cottage.onclick = () => walk(town.sites.find((s) => s.project.index === 1));
  for (const b of fork.querySelectorAll("button")) {
    b.onclick = () => walk(st[b.dataset.lane]);
  }
  if (typeof matchMedia === "function" && matchMedia("(pointer:coarse)").matches === false && innerWidth < 520) canvas3.setAttribute("aria-label", "Look around town");
  function walk(q) {
    if (map.open) map.close();
    cottage.hidden = fork.hidden = hover.hidden = hint.hidden = true;
    town.pause(false);
    town.walkTo(q);
    canvas3.focus({ preventScroll: true });
  }
  map.addEventListener("close", () => {
    if (d.classList.contains("offline43")) return;
    town.pause(!canMove());
    if (canMove()) canvas3.focus({ preventScroll: true });
  });
  for (const s of town.sites) {
    const p = s.project;
    const pin = document.createElement("button");
    pin.className = "pin43";
    pin.textContent = num(p.index);
    pin.dataset.door = p.index;
    if (el("addresses").children[p.index].classList.contains("visited43")) pin.classList.add("visited43");
    const n = p.index, col2 = n < 6 ? n % 2 ? 60 : 40 : [28, 28, 17.5, 17.5, 7, 7, 72, 72, 82.5, 82.5, 93][n - 6];
    const row = n < 6 ? 72 - Math.floor(n / 2) * 16 : n === 16 ? 26 : n % 2 ? 34 : 18;
    pin.style.left = col2 + "%";
    pin.style.top = row + "%";
    pin.setAttribute("aria-label", p.name + ", walk here");
    pin.onclick = () => walk(s);
    el("plan").append(pin);
  }
  for (const id of ["theater", "room60", "family61", "cosmos"]) {
    document.getElementById(id)?.addEventListener("close", () => {
      if (canMove() && !d.classList.contains("offline43")) {
        town.pause(false);
        canvas3.focus({ preventScroll: true });
      }
    });
  }
  const cosmos = document.getElementById("cosmos");
  sun.onclick = () => {
    town.pause(true);
    orbit();
  };
  stop.onclick = () => {
    if (town.walking) {
      town.stop();
      hint.hidden = true;
      return;
    }
    walk(st[nextStop]);
  };
  const knob = stick.firstChild;
  function reset() {
    dragId = null;
    knob.style.transform = "";
    town.setStick(0, 0);
    stick.classList.remove("moving43");
  }
  function move(e) {
    if (dragId !== e.pointerId) return;
    const r = stick.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, lim = r.width * 0.32, l = Math.max(lim, Math.hypot(x, y));
    town.setStick(x / l, -y / l);
    knob.style.transform = "translate(" + x / l * lim + "px," + y / l * lim + "px)";
  }
  stick.onpointerdown = (e) => {
    e.preventDefault();
    if (dragId !== null) return;
    dragId = e.pointerId;
    stick.setPointerCapture(dragId);
    stick.classList.add("moving43");
    move(e);
  };
  stick.onpointermove = move;
  stick.onlostpointercapture = stick.onpointercancel = stick.onpointerup = (e) => {
    if (e.pointerId === dragId) reset();
  };
  window.addEventListener("blur", reset);
  window.addEventListener("keydown", (e) => {
    if (!d.open || d.classList.contains("offline43") || cosmos.open || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.key.toLowerCase() === "m" && (map.open || canMove())) {
      if (map.open) map.close();
      else el("openMap").click();
      e.preventDefault();
    }
    if (!canMove() || e.target.closest("button,a")) return;
    if (e.key === "Enter" && visible) {
      e.preventDefault();
      card.querySelector("a").click();
    }
  });
  canvas3.tabIndex = -1;
  d.classList.add("ready43");
  el("wait").hidden = true;
  el("entry").classList.add("ready43");
  return {
    go(id) {
      walk(typeof id === "number" ? town.sites.find((s) => s.project.index === id) : st[id]);
    },
    hold() {
      reset();
      town.pause(true);
    },
    dispose() {
      d.removeEventListener("pointerdown", dismiss);
      d.removeEventListener("keydown", escape, true);
      people.remove();
      town.dispose();
    },
    enter() {
      label();
      toggle(false);
      reset();
      near(null);
      cottage.hidden = fork.hidden = true;
      hud.hidden = false;
      hover.hidden = true;
      town.pause(false);
      town.enter();
      if (!canMove()) {
        town.pause(true);
        return;
      }
      showHint(innerWidth < 720 || matchMedia("(pointer:coarse)").matches ? "Walk with the left circle, tap a house" : "Drag to look  \xB7  WASD to walk  \xB7  Pick a house", 5e3);
      canvas3.focus({ preventScroll: true });
    },
    preview() {
      reset();
      near(null);
      clearTimeout(timer);
      town.pause(true);
      town.preview();
    }
  };
}
export {
  start
};
