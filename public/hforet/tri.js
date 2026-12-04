(() => {
  const b = document.querySelector(".tburger"), m = document.querySelector(".tmenu");
  const set = (o) => { m.classList.toggle("open", o); b.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
  b.addEventListener("click", () => set(!m.classList.contains("open")));
  m.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  const vo = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target;
    if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .25 });
  document.querySelectorAll("video[data-src]").forEach((v) => vo.observe(v));
  const md = document.querySelector(".tmodal"), mv = md.querySelector("video");
  document.querySelectorAll("[data-film]").forEach((x) => x.addEventListener("click", () => { mv.src = x.dataset.film; md.hidden = false; mv.play().catch(() => {}); }));
  md.querySelector(".tx").addEventListener("click", () => { mv.pause(); mv.removeAttribute("src"); mv.load(); md.hidden = true; });
})();
(() => {
  // 트립틱 방식: 화면에 들어오면 흑백에서 천천히 컬러로, 화면 밖으로 나가면 다시 흑백
  const els = [...document.querySelectorAll("img.bw")];
  els.forEach((e) => e.classList.add("gs"));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.intersectionRatio >= 0.45) e.target.classList.add("col");
    else if (!e.isIntersecting) e.target.classList.remove("col");
  }), { threshold: [0, 0.45] });
  els.forEach((e) => io.observe(e));
})();
(() => {
  const s = document.querySelector(".fmo"); if (!s) return;
  const ct = s.querySelector(".fct"); let raf = 0;
  const count = () => { const t0 = performance.now() + 1400, dur = 110 * 28 + 500;
    const step = (now) => { const p = Math.min(1, Math.max(0, (now - t0) / dur)); ct.textContent = String(Math.round(110 * p)).padStart(3, "0") + " / 110"; if (p < 1) raf = requestAnimationFrame(step); };
    cancelAnimationFrame(raf); raf = requestAnimationFrame(step); };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { s.classList.add("go"); count(); }
    else { s.classList.remove("go"); cancelAnimationFrame(raf); ct.textContent = "000 / 110"; }
  }, { threshold: .35 }).observe(s);
})();
(() => {
  const s = document.getElementById("sk"); if (!s) return;
  const st = s.querySelector(".skst"), steps = [...s.querySelectorAll(".skstep b")], h2 = s.querySelector(".skt h2");
  const T = ["펜 한 자루로<br>시작된 숲 위의 집", "재료와 빛이<br>더해지고", "그리고, 불이 켜지면"];
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let cur = -1, tk = false;
  const run = () => { tk = false;
    const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, s.offsetHeight - innerHeight)));
    const a = 35 + sm(0, .26, p) * 65, b = sm(.42, .78, p) * 100;
    const scan = p < .38 ? a : b; const showScan = (p < .36 && a > 0 && a < 100) || (p > .4 && b > 0 && b < 100);
    st.style.setProperty("--a", a + "%"); st.style.setProperty("--b", b + "%"); st.style.setProperty("--s", scan + "%");
    st.style.setProperty("--z", sm(.78, 1, p).toFixed(3));
    s.querySelector(".scan").style.display = showScan ? "block" : "none";
    const k = p < .38 ? 0 : p < .8 ? 1 : 2;
    if (k !== cur) { cur = k; h2.innerHTML = T[k]; steps.forEach((x, i) => x.classList.toggle("on", i === k)); }
  };
  addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(run); } }, { passive: true }); addEventListener("resize", run); run();
})();
