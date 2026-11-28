"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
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

/**
 * 도시 → 현장: 스크롤하면 서울 전경 위로 둥근 창이 열리며
 * 대표 프로젝트(다온빌) 드론 영상으로 들어간다.
 */
export function CityToSite({ onAll }: { onAll: () => void }) {
  const lang = useLang();
  const ref = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cityScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.35]);
  const r = useTransform(scrollYProgress, [0.12, 0.62], [0, 120]);
  const clip = useTransform(r, (v) => `circle(${v}% at 50% 56%)`);
  const ring = useTransform(r, (v) => `${Math.min(v, 100) * 0.9}vmax`);
  const t1y = useTransform(scrollYProgress, [0.1, 0.3], ["0%", "-140%"]);
  const t2y = useTransform(scrollYProgress, [0.58, 0.78], ["120%", "0%"]);
  const [showUi, setShowUi] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShowUi(v > 0.6);
    const el = vid.current;
    if (el && v > 0.1 && el.paused && !el.dataset.user) el.play().catch(() => {});
  });
  return (
    <section ref={ref} className="relative h-[260svh]" style={{ background: "#11150c" }}>
      <div className="sticky top-[56px] h-[calc(100svh-56px)] overflow-hidden">
        {/* 도시 */}
        <motion.img src="/g0dy098g/city.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ scale: cityScale, transformOrigin: "50% 56%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(17,21,12,.55), rgba(17,21,12,.15) 40%, rgba(17,21,12,.6))" }} />
        <div className="absolute inset-x-0 top-[14%] overflow-hidden px-6 text-white">
          <motion.div style={{ y: t1y }}>
            <div className="gi-en text-[11px] font-bold tracking-[0.2em]" style={{ color: "var(--gi-sand)" }}>FROM CITY TO SITE</div>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.25] tracking-[-0.02em]">{pick(lang, "도시에서,", "From the city,")}<br />{pick(lang, "현장으로.", "into the site.")}</h2>
            <p className="mt-3 text-[13.5px] text-white/75">{pick(lang, "스크롤하면 진행 중인 프로젝트 한 곳으로 들어갑니다", "Scroll to step into a live project")}</p>
          </motion.div>
        </div>
        {/* 금빛 링 */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ width: ring, height: ring, borderColor: "rgba(234,210,162,.75)", boxShadow: "0 0 40px rgba(234,210,162,.35)" }} />
        {/* 현장 영상: 원형 창으로 열림 */}
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <video ref={vid} src="/g0dy098g/video/daonvill-orbit.mp4" poster="/g0dy098g/video/daonvill-orbit-poster.webp" muted loop playsInline preload="metadata" aria-label={pick(lang, "대표 프로젝트 화성 무송 다온빌 외관 드론 영상 (AI 영상 예시)", "Featured project drone video (AI example)")} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,0) 45%, rgba(0,0,0,.7))" }} />
        </motion.div>
        {/* 현장 캡션 + 조작 */}
        <div className="absolute inset-x-0 bottom-0 overflow-hidden px-5 pb-7 text-white">
          <motion.div style={{ y: t2y }}>
            <div className="gi-en text-[11px] font-bold tracking-[0.2em]" style={{ color: "var(--gi-sand)" }}>FEATURED PROJECT</div>
            <h3 className="mt-2 text-[26px] font-extrabold leading-tight">{pick(lang, "화성 무송 다온빌", "Daonvill Musong")}</h3>
            <p className="mt-1 text-[13px] text-white/80">{pick(lang, "2025 신축 · 원룸·투룸 임대 · 리모델링 시뮬레이션", "2025 new build · rentals · remodel simulation")}</p>
            <div className="mt-4 flex items-center gap-2.5" style={{ pointerEvents: showUi ? "auto" : "none" }}>
              <span onClick={() => { if (vid.current) vid.current.dataset.user = "1"; }}><PlayToggle video={vid} /></span>
              <a href="/daonvill" className="flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-bold" style={{ background: "var(--gi-sand)", color: "#1c2414" }}>{pick(lang, "현장 둘러보기", "Visit site")} →</a>
              <button type="button" onClick={onAll} className="flex h-11 items-center rounded-full border px-4 text-[13.5px] font-bold" style={{ borderColor: "rgba(255,255,255,.7)" }}>{pick(lang, "전체 프로젝트", "All projects")}</button>
            </div>
            <div className="mt-3 text-[10.5px] text-white/55">{pick(lang, "AI 영상 · 예시", "AI video · example")}</div>
          </motion.div>
        </div>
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
  { img: "/g0dy098g/ma.webp", ko: ["기업", "상장사와 잇습니다", "경영권 거래 · 유상증자 · 신사업 편입. 자산이 기업의 성장 스토리가 됩니다."], en: ["Companies", "Linked to listed firms", "Control deals, rights offerings, new-business transfers."] },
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
