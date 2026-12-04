(() => {
  const top = document.querySelector(".top"), burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  const hero = document.querySelector("#opening");
  const onScroll = () => {
    const limit = hero ? hero.offsetTop + hero.offsetHeight - 60 : 600;
    top.classList.toggle("solid", scrollY > limit || menu.classList.contains("open"));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setMenu = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기"); document.body.style.overflow = open ? "hidden" : ""; onScroll(); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }, { threshold: .2 });
  document.querySelectorAll(".rv,.rv-img,.stage,.her-img").forEach((el) => io.observe(el));

  const modal = document.querySelector(".modal"), mv = modal.querySelector("video");
  document.querySelectorAll("[data-film]").forEach((b) => b.addEventListener("click", () => { mv.src = b.dataset.film; modal.hidden = false; mv.play().catch(() => {}); }));
  modal.querySelector(".modal-x").addEventListener("click", () => { mv.pause(); mv.removeAttribute("src"); mv.load(); modal.hidden = true; });
})();
(() => {
  const ot = document.querySelector("#onetake"), v = document.querySelector("#otv");
  if (!ot) return;
  const CHS = [[0,'북한산 자락'],[8,'증산역'],[12,'수변 산책로'],[27,'헤리티지포레'],[41,'스카이 가든'],[54,'불광천'],[78,'새절역'],[90,'다시 타워로'],[96,'그랜드 로비'],[105,'라운지·아트리움'],[141,'레지던스'],[162,'스카이 뷰'],[180,'스트리트몰'],[192,'마켓 갤러리'],[201,'나이트 뷰'],[209,'엔딩']];
  const mm = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const box = document.querySelector("#chs"), tc = document.querySelector("#otc"), bar = document.querySelector("#otb");
  box.innerHTML = CHS.map(([s, l]) => `<button type="button" data-s="${s}"><i>${mm(s)}</i><b>${l}</b></button>`).join("");
  const btns = [...box.querySelectorAll("button")]; let cur = -1, paused = false;
  btns.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); v.currentTime = +b.dataset.s; paused = false; v.play().catch(() => {}); }));
  v.addEventListener("click", () => { paused = !paused; paused ? v.pause() : v.play().catch(() => {}); });
  v.addEventListener("timeupdate", () => {
    const t = v.currentTime; bar.style.transform = `scaleX(${v.duration ? t / v.duration : 0})`;
    const k = CHS.reduce((a, c, i) => (t >= c[0] ? i : a), 0);
    tc.textContent = `${mm(t)} · ${CHS[k][1]}`;
    if (k !== cur) { cur = k; btns.forEach((b, i) => b.classList.toggle("on", i === k)); box.scrollTo({ left: btns[k].offsetLeft - 16, behavior: "smooth" }); }
  });
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !paused) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }, { threshold: .3 }).observe(ot);
})();
