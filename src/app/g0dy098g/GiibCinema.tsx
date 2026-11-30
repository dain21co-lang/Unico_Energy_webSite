"use client";

import AmbientVideo from "./AmbientVideo";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang, pick } from "./i18n";

const EASE = [0.16, 1, 0.3, 1] as const;

/** 재생·정지 버튼 */
function PlayToggle({ video, light = true }: { video: React.RefObject<HTMLVideoElement | null>; light?: boolean }) {
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const on = () => setPlaying(true), off = () => setPlaying(false);
    v.addEventListener("play", on); v.addEventListener("pause", off);
    return () => { v.removeEventListener("play", on); v.removeEventListener("pause", off); };
  }, [video]);
  return (
    <button
      type="button"
      onClick={() => { const v = video.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); }}
      aria-label={playing ? "정지" : "재생"}
      className="flex h-11 w-11 items-center justify-center rounded-full backdrop-blur"
      style={{ background: light ? "rgba(255,255,255,.88)" : "rgba(20,24,14,.7)", color: light ? "#1c2414" : "#fff" }}
    >
      {playing ? (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.4" height="12" rx="1" fill="currentColor" /><rect x="8.6" y="1" width="3.4" height="12" rx="1" fill="currentColor" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5 12.5 7 3 12.5z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

/** 서울 야경에서 도시 모형으로 이어지는 첫 스크롤. */
export function CityModelReveal({ onAll }: { onAll: () => void }) {
  const lang = useLang();
  const [opened, setOpened] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cityScale = useTransform(scrollYProgress, [0, 0.65], [1, 1.12]);
  const clip = useTransform(scrollYProgress, [0.08, 0.8], ["circle(0% at 58% 54%)", "circle(100% at 58% 54%)"]);
  const modelScale = useTransform(scrollYProgress, [0.08, 0.8], [1.06, 1]);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(ref);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (visible && !reducedMotion) element.play().catch(() => {});
    else element.pause();
  }, [visible, reducedMotion]);

  function adjustIntroSpeed(element: HTMLVideoElement) {
    const rate = element.currentTime < 2.5 ? 1.6 : 1;
    if (element.playbackRate !== rate) element.playbackRate = rate;
  }

  return (
    <section ref={ref} className={reducedMotion ? "relative" : "relative h-[165svh]"} aria-label={pick(lang, "한강과 서울 도시 모형", "Han River and Seoul scale model")}>
      <div className={`h-[calc(100svh-56px)] overflow-hidden bg-[#101d31] ${reducedMotion ? "relative" : "sticky top-[56px]"}`}>
        {!reducedMotion && (
          <motion.img src="/g0dy098g/city.webp" alt="" className="absolute inset-0 h-full w-full object-cover" style={{ scale: cityScale, transformOrigin: "58% 54%" }} />
        )}
        <motion.div className="absolute inset-0" style={reducedMotion ? undefined : { clipPath: opened ? undefined : clip, scale: opened ? undefined : modelScale }}
          animate={opened && !reducedMotion ? { clipPath: "circle(100% at 58% 54%)", scale: 1 } : undefined}
          transition={{ duration: 0.85, ease: EASE }}>
          <picture>
            <source media="(min-aspect-ratio: 5/4) and (min-width: 768px)" srcSet="/g0dy098g/city-model-wide.webp" />
            <img src="/g0dy098g/city-model.webp" alt="" className="h-full w-full object-cover" decoding="async" />
          </picture>
          {!reducedMotion && <>
            <AmbientVideo ref={video} src="/g0dy098g/video/city-flow.mp4" onPlay={(event) => adjustIntroSpeed(event.currentTarget)} onTimeUpdate={(event) => adjustIntroSpeed(event.currentTarget)} muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" />
          </>}
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#101924]/85 to-transparent" />
        {!opened && !reducedMotion && (
          <button type="button" data-city-open aria-label={pick(lang, "도시 영상 펼치기", "Reveal the city video")}
            className="absolute inset-0 cursor-pointer touch-pan-y focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            onClick={() => {
              setOpened(true);
              video.current?.play().catch(() => {});
            }}
          />
        )}
        <button type="button" onClick={onAll} className="absolute bottom-7 left-5 min-h-11 rounded-full border border-white/70 bg-[#101924]/80 px-5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4">
          {pick(lang, "전체 프로젝트 보기", "View all projects")} →
        </button>
      </div>
    </section>
  );
}

/**
 * 가까이 보기 (Apple식): 실물자산 → 거래 구조 → 기업을
 * 화면 하나에 고정하고 스크롤에 따라 하나씩 바꿔 보여 준다.
 */
const STEPS = [
  { img: "/g0dy098g/develop.webp", ko: ["실물자산", "현장에서 시작합니다", "부동산 개발 · 엣지 AI 데이터센터 · NPL. 등기부와 현장을 먼저 확인합니다."], en: ["Real assets", "It starts on site", "Real estate, edge AI data centers, NPL — registry and site checked first."] },
  { img: "/g0dy098g/dealroom.webp", ko: ["거래 구조", "구조로 지킵니다", "SPV · 트랜치 · 메자닌. 자산을 투자 단위로 나누고 위험을 계약에 담습니다."], en: ["Deal structure", "Protected by structure", "SPV, tranches, mezzanine — assets become investable units."] },
  { img: "/g0dy098g/closer-company.webp", ko: ["기업", "상장사와 잇습니다", "경영권 거래 · 유상증자 · 신사업 편입. 자산이 기업의 성장 스토리가 됩니다."], en: ["Companies", "Linked to listed firms", "Control deals, rights offerings, new-business transfers."] },
];
export function CloserLook() {
  const lang = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(2, Math.max(0, Math.floor(v * 3.2)))));
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section ref={ref} className="relative h-[300svh]" style={{ background: "#f4f1ea" }}>
      <div className="sticky top-[56px] flex h-[calc(100svh-56px)] flex-col overflow-hidden px-5 pt-7 pb-6">
        <div className="gi-en text-[11px] font-bold tracking-[0.2em]" style={{ color: "var(--gi-copper)" }}>TAKE A CLOSER LOOK</div>
        <h2 className="mt-2 text-[24px] font-extrabold leading-tight" style={{ color: "var(--gi-black)" }}>{pick(lang, "자산에서 기업까지, 한 걸음씩", "From asset to company, step by step")}</h2>
        {/* 진행 표시 */}
        <div className="mt-4 flex gap-1.5">
          {STEPS.map((s, i) => (
            <div key={i} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: "rgba(28,36,20,.15)" }}>
              <motion.div className="h-full origin-left" style={{ background: "var(--gi-copper)" }} animate={{ scaleX: step >= i ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
            </div>
          ))}
        </div>
        {/* 이미지: 단계마다 아래에서 위로 덮으며 교체 */}
        <div className="relative mt-4 min-h-0 flex-1 overflow-hidden rounded-[10px]" style={{ background: "#1c2414" }}>
          {STEPS.map((s, i) => (
            <motion.div key={i} className="absolute inset-0" initial={false} animate={{ clipPath: step >= i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }} transition={{ duration: 0.9, ease: EASE }}>
              <motion.img src={s.img} alt="" aria-hidden="true" className="h-full w-full object-cover" initial={false} animate={{ scale: step === i ? 1.08 : 1 }} transition={{ duration: 6, ease: "linear" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.65))" }} />
            </motion.div>
          ))}
          <div className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-bold" style={{ background: "rgba(255,255,255,.9)", color: "#1c2414" }}>0{step + 1} / 03</div>
        </div>
        {/* 문장 */}
        <div className="relative mt-4 h-[118px] overflow-hidden">
          {STEPS.map((s, i) => {
            const [k, h, d] = lang === "en" ? s.en : s.ko;
            return (
              <motion.div key={i} className="absolute inset-0" initial={false} animate={{ y: step === i ? "0%" : step > i ? "-110%" : "110%" }} transition={{ duration: 0.7, ease: EASE }}>
                <div className="text-[12px] font-bold" style={{ color: "var(--gi-copper)" }}>{k}</div>
                <div className="mt-1 text-[21px] font-extrabold" style={{ color: "var(--gi-black)" }}>{h}</div>
                <p className="mt-1.5 text-[13.5px] leading-[1.65]" style={{ color: "var(--gi-sub)" }}>{d}</p>
              </motion.div>
            );
          })}
        </div>
        <motion.div aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-full origin-left" style={{ scaleX: bar, background: "var(--gi-copper)" }} />
      </div>
    </section>
  );
}

export { PlayToggle };
export function useAutoPlay(ref: React.RefObject<HTMLVideoElement | null>) {
  const inView = useInView(ref, { amount: 0.4 });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !v.dataset.user) v.play().catch(() => {});
    else if (!inView) v.pause();
  }, [inView, ref]);
}
