(() => {
  const top = document.querySelector(".top"), burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  const hero = document.querySelector("#hero");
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
