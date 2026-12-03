const EN = document.documentElement.lang === "en";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
for (const video of document.querySelectorAll("video[data-src]")) {
  const button = video.parentElement.querySelector(".media-toggle");
  let manuallyPaused = false;
  let visible = false;
  function play() {
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    video.play().catch(() => {});
  }
  function update() {
    if (!visible || reducedMotion.matches) video.pause();
    else if (!manuallyPaused && !video.ended) play();
  }
  if (button) {
    button.hidden = false;
    button.addEventListener("click", () => {
      manuallyPaused = !video.paused;
      if (manuallyPaused) video.pause();
      else {
        if (video.ended) video.currentTime = 0;
        play();
      }
    });
    video.addEventListener("playing", () => { button.textContent = EN ? "Pause" : "영상 일시정지"; });
    video.addEventListener("pause", () => { button.textContent = EN ? "Play film" : "영상 재생"; });
    video.addEventListener("ended", () => { button.textContent = EN ? "Replay" : "영상 다시 보기"; });
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
    update();
  }, {threshold: .35});
  observer.observe(video);
  reducedMotion.addEventListener("change", update);
}

const heroSequence = document.querySelector(".hero-sequence");
if (heroSequence) {
  const hero = heroSequence.querySelector(".hero");
  const stage = heroSequence.querySelector(".opening-stage");
  const rightCard = stage.querySelector(".opening-strip");
  const target = document.querySelector(".opening-insert");
  const morph = target.querySelector(".opening-morph");
  const header = document.querySelector("header");
  let frame = 0;

  function updateOpening() {
    frame = 0;
    if (reducedMotion.matches) return;

    const headerHeight = header.offsetHeight;
    const cardTop = 73;
    const travel = Math.max(1, stage.offsetHeight * cardTop / 100 - 100);
    const distance = headerHeight - heroSequence.getBoundingClientRect().top;
    const progress = Math.min(1, Math.max(0, distance / travel));
    const scale = progress * progress * (3 - 2 * progress);

    const seam = 100 - 50 * scale;
    stage.style.setProperty("--opening-inset", `${cardTop * progress}% ${100 - seam}% 0 ${5 * scale}%`);
    stage.style.setProperty("--opening-photo-left", `${seam}%`);
    stage.style.setProperty("--opening-photo-top", `${cardTop * progress}%`);
    hero.style.setProperty("--hero-copy-opacity", Math.max(0, 1 - progress * 2.5));
    hero.style.setProperty("--hero-shade-opacity", Math.max(0, 1 - progress * 2.5));

    const destination = target.getBoundingClientRect();
    const span = Math.min(270, window.innerHeight * 0.36);
    const cardHold = 80;
    const start = travel + cardHold;
    const movement = Math.min(1, Math.max(0, (distance - start) / span));
    const moving = movement > 0 && movement < 1;
    morph.classList.toggle("is-pending", movement === 0);
    morph.classList.toggle("is-moving", moving);
    rightCard.classList.toggle("is-morphing", movement > 0);
    const portraitHeight = destination.width * 16 / 9;
    target.style.setProperty("--insert-height", movement === 1 ? `${portraitHeight}px` : "0px");
    if (!moving) {
      morph.style.removeProperty("--morph-origin-opacity");
      return;
    }

    const origin = rightCard.getBoundingClientRect();
    const amount = movement * movement * (3 - 2 * movement);
    morph.style.setProperty("--morph-x", `${(origin.left - destination.left) * (1 - amount)}px`);
    const verticalOffset = (origin.top - destination.top) * (1 - amount);
    const movingHeight = origin.height + (portraitHeight - origin.height) * amount;
    target.style.setProperty("--insert-height", `${Math.max(0, verticalOffset + movingHeight)}px`);
    morph.style.setProperty("--morph-y", `${verticalOffset}px`);
    morph.style.setProperty("--morph-width", `${origin.width + (destination.width - origin.width) * amount}px`);
    morph.style.setProperty("--morph-height", `${movingHeight}px`);
    morph.style.setProperty("--morph-origin-opacity", 1 - amount);
  }


  function scheduleOpening() {
    if (!frame) frame = requestAnimationFrame(updateOpening);
  }

  window.addEventListener("scroll", scheduleOpening, { passive: true });
  window.addEventListener("resize", scheduleOpening);
  reducedMotion.addEventListener("change", scheduleOpening);
  scheduleOpening();
}

const gallery = document.querySelector(".gallery-scroll");
if (gallery) {
  const stage = gallery.querySelector(".gallery-stage");
  const track = gallery.querySelector(".gallery-track");
  let travel = 0;
  let frame = 0;

  function renderGallery() {
    frame = 0;
    if (reducedMotion.matches) return;
    const top = parseFloat(getComputedStyle(stage).top);
    const progress = Math.min(travel, Math.max(0, top - gallery.getBoundingClientRect().top));
    track.style.setProperty("--gallery-x", `${-progress}px`);
  }

  function measureGallery() {
    gallery.classList.toggle("is-scroll-driven", !reducedMotion.matches);
    if (reducedMotion.matches) return;
    travel = Math.max(0, track.offsetWidth - stage.clientWidth);
    gallery.style.setProperty("--gallery-travel", `${travel}px`);
    renderGallery();
  }

  window.addEventListener("scroll", () => {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(renderGallery);
  }, { passive: true });
  window.addEventListener("resize", measureGallery);
  reducedMotion.addEventListener("change", measureGallery);
  measureGallery();
}

const cardSlots = document.querySelectorAll(".terrace-detail, .gallery-suite-card");
const cardFlights = new Map();
const cardObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const slot = entry.target;
    if (!entry.isIntersecting) {
      cardFlights.get(slot)?.cancel();
      cardFlights.delete(slot);
      continue;
    }
    if (reducedMotion.matches || cardFlights.has(slot)) continue;
    const suite = slot.classList.contains("gallery-suite-card");
    const image = slot.querySelector("img");
    image.style.transformOrigin = suite ? "top right" : "bottom left";
    const animation = image.animate([
      { transform: "scale(1)" },
      { transform: "scale(.85)", offset: .36 },
      { transform: "scale(.95)", offset: .68 },
      { transform: "scale(1)" },
    ], { duration: 1600, delay: suite ? 300 : 0, easing: "ease-in-out" });
    cardFlights.set(slot, animation);
  }
}, { threshold: .45 });
for (const slot of cardSlots) cardObserver.observe(slot);
reducedMotion.addEventListener("change", () => {
  for (const animation of cardFlights.values()) animation.cancel();
  cardFlights.clear();
});

/* OIA plan motion graphic: start when visible, count 51 → 104 */
(() => {
  const box = document.querySelector(".oia-motion");
  if (!box) return;
  const num = box.querySelector(".om-num");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) { num.textContent = "110"; return; }
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    box.classList.add("play");
    setTimeout(() => {
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1300), ease = 1 - Math.pow(1 - k, 3);
        num.textContent = String(Math.round(78 + 32 * ease));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 10400);
  }, { threshold: .35 });
  seen.observe(box);
})();

/* compensate for enlarged system text (Android web views, large-font phones) */
(() => {
  const probe = document.createElement("span");
  probe.textContent = "M";
  probe.style.cssText = "position:absolute;left:-999px;top:0;font:100px/1 serif;visibility:hidden";
  document.body.appendChild(probe);
  const f = probe.getBoundingClientRect().height / 100;
  const cs = parseFloat(getComputedStyle(probe).fontSize) / 100;
  probe.remove();
  const k = Math.max(f, cs);
  if (k > 1.05) document.documentElement.style.setProperty("--tz", (1 / k).toFixed(3));
})();

/* plan infographic: animate + count up on view */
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
