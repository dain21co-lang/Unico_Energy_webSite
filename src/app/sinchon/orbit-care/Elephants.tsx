"use client";

import { useEffect, useRef, useState } from "react";

/*
 * 코끼리 가족(할머니·어미·아기) — /sinchon/brief 파스텔 판에서 옮겨 온 도입부와 엔딩
 * 걷는 프레임을 세로 선 하프톤으로 그린다. 투명도 애니메이션 없음(위치·선 길이만 움직임)
 */
const INK = "#3a2f27";
const PENCIL = "#8291b5"; /* 코끼리 소묘용 파스텔 연필색 */
const PAPER = "#fffdf8";
const HATCH =
  "repeating-linear-gradient(118deg,rgba(58,47,39,.045) 0 1px,transparent 1px 6px),repeating-linear-gradient(28deg,rgba(58,47,39,.03) 0 1px,transparent 1px 13px)";
const FPS = 12;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const hash = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type Src = { w: number; h: number; d: Float32Array | null; col: number; pose: (t: number) => void };

function loadWalk(url: string, sw: number, sh: number, nf: number, nc: number, col = 3): Src {
  const src: Src = { w: sw, h: sh, d: null, col, pose: () => {} };
  let frames: Uint8Array[] | null = null;
  let lastT = -1;
  const im = new Image();
  im.onload = () => {
    const o = document.createElement("canvas");
    o.width = im.naturalWidth;
    o.height = im.naturalHeight;
    const x = o.getContext("2d");
    if (!x) return;
    x.drawImage(im, 0, 0);
    try {
      const px = x.getImageData(0, 0, o.width, o.height).data;
      const n = sw * sh;
      const fs: Uint8Array[] = [];
      for (let f = 0; f < nf; f++) {
        const a = new Uint8Array(n);
        const ox = (f % nc) * sw;
        const oy = Math.floor(f / nc) * sh;
        for (let y = 0; y < sh; y++) for (let xx = 0; xx < sw; xx++) a[y * sw + xx] = px[((oy + y) * o.width + ox + xx) * 4];
        fs.push(a);
      }
      frames = fs;
      src.d = new Float32Array(n);
    } catch {
      /* 그릴 수 없으면 빈 채로 둔다 */
    }
  };
  im.src = url;
  src.pose = (t: number) => {
    if (!frames || !src.d || t === lastT) return;
    lastT = t;
    const f = (t * FPS) % nf;
    const i = Math.floor(f);
    const k = f - i;
    const A = frames[i];
    const B = frames[(i + 1) % nf];
    const cur = src.d;
    for (let j = 0, n = cur.length; j < n; j++) cur[j] = (A[j] + (B[j] - A[j]) * k) / 255;
  };
  return src;
}

function makeDrawer(cv: HTMLCanvasElement, css: number, src: Src) {
  const SW = src.w;
  const SH = src.h;
  const c = cv.getContext("2d");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const DRIP = 26;
  const W = Math.round(css * dpr);
  const sc = W / SW;
  const Hh = Math.round((SH + DRIP) * sc);
  cv.width = W;
  cv.height = Hh;
  cv.style.width = css + "px";
  cv.style.height = Math.round(Hh / dpr) + "px";
  return (p: number, t: number, color: string) => {
    if (!c || !src.d) return;
    src.pose(t);
    const cur = src.d;
    c.clearRect(0, 0, W, Hh);
    /* 연필 소묘: 밝기에 따라 빗금을 겹쳐 긋고, 가장자리는 점선 윤곽으로 */
    const s = Math.max(1, Math.round((2.6 * dpr) / sc));
    const g = s * sc;
    const A: number[][] = [[], [], []];
    const E: number[] = [];
    for (let sx = 0; sx < SW; sx += s) {
      const h = hash(sx + 3);
      const top = SH * (1 - clamp(p * 1.45 - h * 0.4));
      let last = -1;
      for (let sy = SH - 1; sy >= 0; sy -= s) {
        if (sy < top) break;
        const L = cur[sy * SW + sx];
        if (L < 0.06) continue;
        if (last < 0) last = sy;
        const x = (sx + 0.5 * s) * sc + (hash(sx * 7.1 + sy * 3.3) - 0.5) * g * 0.5;
        const y = (sy + 0.5 * s) * sc + (hash(sx * 1.7 + sy * 9.1) - 0.5) * g * 0.5;
        const r = g * (0.55 + 0.5 * L);
        const b = L < 0.35 ? 0 : L < 0.65 ? 1 : 2;
        A[b].push(x - r, y + r, x + r, y - r);
        if (L > 0.5) A[b > 0 ? b - 1 : 0].push(x - r * 0.8, y - r * 0.8, x + r * 0.8, y + r * 0.8);
        const l = sx >= s ? cur[sy * SW + sx - s] : 0;
        const rr = sx + s < SW ? cur[sy * SW + sx + s] : 0;
        const u = sy >= s ? cur[(sy - s) * SW + sx] : 0;
        const dn = sy + s < SH ? cur[(sy + s) * SW + sx] : 0;
        if (l < 0.06 || rr < 0.06 || u < 0.06 || dn < 0.06) E.push(x, y);
      }
      if (last > SH * 0.93) {
        const len = (3 + h * 22) * clamp(p * 1.3 - 0.3);
        if (len > 2 && h > 0.45) A[0].push((sx + 0.5) * sc, (last + 2) * sc, (sx + 0.5) * sc, (last + len) * sc);
      }
    }
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineCap = "round";
    const al = [0.4, 0.62, 0.88];
    const lw = [0.7, 0.85, 1];
    for (let k = 0; k < 3; k++) {
      c.globalAlpha = al[k];
      c.lineWidth = lw[k] * dpr;
      c.beginPath();
      const a = A[k];
      for (let i = 0; i < a.length; i += 4) {
        c.moveTo(a[i], a[i + 1]);
        c.lineTo(a[i + 2], a[i + 3]);
      }
      c.stroke();
    }
    c.globalAlpha = 0.95;
    for (let i = 0; i < E.length; i += 2) c.fillRect(E[i] - 0.65 * dpr, E[i + 1] - 0.65 * dpr, 1.3 * dpr, 1.3 * dpr);
    c.globalAlpha = 1;
  };
}

/* 한 번 정한 진행값(0→1)에 따라 코끼리를 그리는 캔버스. mode "time" = 시간으로 자람, "scroll" = 화면에 들어온 만큼 자람 */
export function ElephantCanvas({ kind, size, mode, onGrown, color = PENCIL, className = "mx-auto block" }: { kind: "walk" | "front"; size: number; mode: "time" | "scroll"; onGrown?: () => void; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const grown = useRef(false);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const src = kind === "walk" ? loadWalk("/sinchon/brief/walk.webp", 200, 117, 111, 10) : loadWalk("/sinchon/brief/front-walk.webp", 250, 177, 111, 10, 2.2);
    const draw = makeDrawer(cv, size, src);
    const t0 = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const t = now / 1000;
      let p = 1;
      if (mode === "time") {
        const k = clamp((now - t0) / 3600);
        p = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        if (k >= 1 && !grown.current) {
          grown.current = true;
          onGrown?.();
        }
        draw(p, t, color);
      } else {
        const r = cv.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.bottom > 0 && r.top < vh) draw(clamp((vh - r.top) / (vh * 0.4)), t, color);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, size, mode, color]);
  return <canvas ref={ref} width={10} height={10} className={className} role="img" aria-label="할머니, 어미, 아기 코끼리 세 마리가 함께 걸어가는 상징 형상" />;
}

/* 도입부: 코끼리 가족이 선으로 자라난 뒤, 화면을 터치하면 위로 걷히며 사이트가 열린다 */
export function ElephantGate({ en = false }: { en?: boolean }) {
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (gone) return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => {
      el.style.overflow = prev;
    };
  }, [gone]);
  if (gone) return null;
  const enter = () => {
    if (!ready || leaving) return;
    setLeaving(true);
    window.scrollTo(0, 0);
    window.setTimeout(() => setGone(true), 1050);
  };
  return (
    <div
      onClick={enter}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") enter();
      }}
      role="button"
      tabIndex={0}
      aria-label={en ? "Touch to enter" : "화면을 터치하면 시작합니다"}
      className="fixed inset-0 z-[300] mx-auto flex max-w-[480px] flex-col items-center justify-center"
      style={{
        backgroundColor: PAPER,
        backgroundImage: HATCH,
        color: INK,
        cursor: ready ? "pointer" : "default",
        transform: leaving ? "translateY(-101%)" : "none",
        transition: "transform 1s cubic-bezier(.7,0,.2,1)",
      }}
    >
      <ElephantCanvas kind="walk" size={220} mode="time" onGrown={() => setReady(true)} />
      <p className="mt-3 text-[11px] tracking-[.24em]" style={{ fontFamily: "ui-monospace,Menlo,monospace" }}>
        {ready ? (en ? "TOUCH THE SCREEN" : "화면을 터치하세요") : "LOADING"}
      </p>
      <p
        className="mt-4 rounded-full px-5 py-2.5 text-[10px] tracking-[.26em]"
        style={{ fontFamily: "ui-monospace,Menlo,monospace", border: `1.4px solid ${INK}`, transform: ready ? "scale(1)" : "scale(0)", transition: "transform .5s cubic-bezier(.2,.9,.3,1.3)" }}
        aria-hidden
      >
        TOUCH TO ENTER
      </p>
      <p className="absolute bottom-8 left-6 text-left text-[10px] leading-[1.6] tracking-[.18em]" style={{ fontFamily: "ui-monospace,Menlo,monospace", color: "#6a5a4d" }}>
        {en ? "RECOVERY" : "회복"}
        <br />
        {en ? "RESIDENCE · SINCHON" : "레지던스 · 신촌"}
      </p>
    </div>
  );
}

/* 엔딩: 정면으로 걸어오는 코끼리 가족 + 세 세대의 약속 */
export function ElephantEnding({ en = false }: { en?: boolean }) {
  return (
    <section className="relative px-6 pb-16 pt-14 text-center" style={{ backgroundColor: PAPER, backgroundImage: HATCH, color: INK }}>
      <svg viewBox="0 0 240 14" preserveAspectRatio="none" className="absolute inset-x-0 -top-[7px] h-[14px] w-full" aria-hidden>
        <path d="M0 8C18 3 30 11 52 7S92 2 118 8S160 12 188 6S226 4 240 8" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <ElephantCanvas kind="front" size={290} mode="scroll" />
      <p className="mt-2 text-[10px] tracking-[.26em]" style={{ fontFamily: "ui-monospace,Menlo,monospace", color: "#6a5a4d" }}>
        THREE GENERATIONS · ONE LIFETIME
      </p>
      <p className="serif mt-5 text-[40px] font-bold leading-[1.02] tracking-[.02em]">
        ORBIT CARE
        <br />
        <span className="text-[30px]">SINCHON</span>
      </p>
      <p className="mt-4 text-[11px] tracking-[.2em]" style={{ color: "#5a483b" }}>
        {en ? "Sinchon Care House (working title)" : "신촌 평생주치의 케어하우스(가칭)"}
      </p>
      <p className="mx-auto mt-6 max-w-[330px] text-[11px] leading-[1.8]" style={{ color: "#6a5a4d" }}>
        {en
          ? "This page is a virtual scenario for review, not a confirmed plan or contract. Images and videos are AI examples and may differ from reality."
          : "이 화면은 검토용 가상 시뮬레이션이며, 확정된 시설 계획이나 계약 내용이 아닙니다. 이미지와 영상은 AI로 만든 예시이며 실제와 다를 수 있습니다. 인근 대학·병원은 위치 안내이며, 공식 제휴를 뜻하지 않습니다."}
      </p>
    </section>
  );
}
