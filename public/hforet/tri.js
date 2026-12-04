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
  const els = [...document.querySelectorAll(".pic img,.vbox video,.fcard img,.tour img,.tm-logo")].filter((e) => !e.closest(".thero"));
  els.forEach((e) => e.classList.add("gs"));
  let tick = false;
  const run = () => {
    const vh = innerHeight;
    for (const e of els) {
      const r = e.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      // 화면 아래에서 들어와 화면 중간쯤 오면 완전 컬러
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55)));
      e.style.setProperty("--g", (1 - p).toFixed(3));
    }
    tick = false;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener("resize", run); run();
})();
