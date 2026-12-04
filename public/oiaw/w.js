(() => {
  const h = document.querySelector(".wh"), b = document.querySelector(".wbg"), m = document.querySelector(".wmenu");
  const sc = () => h.classList.toggle("solid", scrollY > innerHeight * .7 || m.classList.contains("open"));
  addEventListener("scroll", sc, { passive: true }); sc();
  const set = (o) => { m.classList.toggle("open", o); b.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; sc(); };
  b.addEventListener("click", () => set(!m.classList.contains("open")));
  m.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  const vo = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target;
    if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 });
  document.querySelectorAll("video[data-src]").forEach((v) => vo.observe(v));
})();
/* OIA plan motion graphic: start when visible, count 51 → 104 */
(() => {
  const box = document.querySelector(".oia-motion");
  if (!box) return;
  const num = box.querySelector(".om-num");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) { num.textContent = "104"; return; }
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    box.classList.add("play");
    setTimeout(() => {
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1300), ease = 1 - Math.pow(1 - k, 3);
        num.textContent = String(Math.round(51 + 53 * ease));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 10400);
  }, { threshold: .35 });
  seen.observe(box);
})();/* plan infographic: animate + count up on view */
(() => {
  const rows = document.querySelectorAll(".prow");
  if (!rows.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = (el) => {
    const to = +el.dataset.to, t0 = performance.now(), dur = 1200;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = String(Math.round(to * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) {
      e.target.classList.add("in");
      const n = e.target.querySelector(".pn");
      if (still) n.textContent = n.dataset.to; else count(n);
      io.unobserve(e.target);
    }
  }, { threshold: .4 });
  rows.forEach((r) => io.observe(r));
})();
(() => {
  const l = document.querySelector(".awl"), q = document.querySelector(".awq"); if (!l) return;
  const run = () => { l.classList.add("go");
    l.querySelectorAll("b[data-to]").forEach((b, k) => { const to = +b.dataset.to, u = b.dataset.u || "", t0 = performance.now() + 200 + k * 120, d = 1400;
      const st = (t) => { const p = Math.min(1, Math.max(0, (t - t0) / d)), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(to * e) + u; if (p < 1) requestAnimationFrame(st); };
      requestAnimationFrame(st); });
    setTimeout(() => q && q.classList.add("go"), 1600); };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: .3 });
  io.observe(l);
})();
(() => {
  const s = document.getElementById("gpan"); if (!s) return;
  const st = s.querySelector(".gp-st"), im = s.querySelector(".gp-img"), cap = s.querySelector(".gp-cap"); let tk = false;
  const run = () => { tk = false;
    const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, s.offsetHeight - innerHeight)));
    const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const travel = Math.max(0, im.offsetHeight - st.offsetHeight);
    im.style.setProperty("--y", (-travel * e).toFixed(1) + "px");
    im.style.setProperty("--sc", (1.06 - .06 * e).toFixed(3));
    cap.classList.toggle("on", p > .82);
  };
  addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener("resize", run); im.addEventListener("load", run); run();
})();
(() => {
  const s = document.getElementById("hgal"); if (!s) return;
  const tr = s.querySelector(".hg-tr"), bar = s.querySelector(".hg-bar i"); let tk = false;
  const run = () => { tk = false;
    const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, s.offsetHeight - innerHeight)));
    const travel = Math.max(0, tr.scrollWidth - innerWidth + 24);
    tr.style.setProperty("--x", (innerWidth * .35 - (travel + innerWidth * .35) * p).toFixed(1) + "px");
    bar.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener("resize", run); addEventListener("load", run); run();
})();
(() => {
  const s = document.getElementById("wsh"); if (!s) return;
  const st = s.querySelector(".ws-st"), v = s.querySelector("video"); let tk = false;
  if (v && !v.src) { v.src = v.dataset.src; v.play().catch(() => {}); }
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const run = () => { tk = false;
    const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, s.offsetHeight - innerHeight)));
    const a = sm(.05, .6, p), b = sm(.35, .8, p), c = sm(.5, .95, p);
    st.style.setProperty("--t", (12 * a) + "%"); st.style.setProperty("--r", (46 * a) + "%");
    st.style.setProperty("--b", (58 * a) + "%"); st.style.setProperty("--l", (6 * a) + "%"); st.style.setProperty("--rd", (4 * a) + "px");
    st.style.setProperty("--cy", (-60 * a) + "px");
    st.style.setProperty("--sx", (120 - 120 * b) + "%");
    st.style.setProperty("--ty", (60 - 60 * c) + "px"); st.style.setProperty("--cc", (100 - 100 * c) + "%");
  };
  addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener("resize", run); run();
})();
