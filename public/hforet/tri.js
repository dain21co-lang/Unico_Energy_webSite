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
  const els = [...document.querySelectorAll(".pic img,.vbox video,.fcard img,.tour img,.tm-logo,.room img")].filter((e) => !e.closest(".thero"));
  els.forEach((e) => e.classList.add("gs"));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.intersectionRatio >= 0.45) e.target.classList.add("col");
    else if (!e.isIntersecting) e.target.classList.remove("col");
  }), { threshold: [0, 0.45] });
  els.forEach((e) => io.observe(e));
})();
