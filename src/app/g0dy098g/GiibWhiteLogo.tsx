"use client";
import { useId } from "react";
import type React from "react";
import { motion } from "framer-motion";

/* .co.kr 전용: 제공된 흰색·골드 심볼을 벡터로 재구성. 기존의 선 드로잉, 상승 채움, 궤도 및 광택 연출 유지. */
const G = "M253 118 C154 146 80 222 80 317 C80 405 153 478 254 498 L254 318 H170 Q205 326 205 355 V450 C154 425 130 383 130 324 C130 245 183 181 253 155 Z";
const B = "M405 118 C500 151 571 200 571 253 Q570 283 533 296 C568 306 588 332 588 359 C588 424 502 481 405 498 Z M450 160 V286 C495 274 524 256 524 238 C524 211 492 181 450 160 Z M450 312 V461 C497 443 534 407 534 368 C534 340 502 321 450 312 Z";
const TOWERS = "M269 98 L321 61 V505 L269 500 Z M339 29 L388 65 V500 L339 505 Z";
const CAPS = "M269 98 L305 73 V144 L269 170 Z M339 29 L388 65 V136 L339 100 Z";
const REAR = "M80 245 C36 257 17 279 17 297 C17 329 77 349 120 356 L126 345 C72 333 41 312 41 296 C41 280 55 263 80 245 Z M570 245 C615 258 649 279 649 297 C649 322 611 343 568 353 L561 342 C608 325 627 313 627 296 C627 279 607 261 570 245 Z";
const FRONT = "M17 297 C18 333 139 375 333 375 C528 375 648 332 649 297 C625 333 512 363 333 363 C151 363 41 332 17 297 Z";
const GOLD = "#C9A052", WHITE = "#F6F5ED";
const E = [0.16, 1, 0.3, 1] as const;

export default function GiibWhiteLogo({ animate = true, className, style, tagline = true }: { animate?: boolean; className?: string; style?: React.CSSProperties; tagline?: boolean }) {
  const id = useId().replace(/:/g, "");
  const transition = (delay: number, duration: number) => ({ delay: animate ? delay : 0, duration: animate ? duration : 0, ease: E });
  return (
    <svg viewBox={tagline ? "-96 0 858 690" : "-96 0 858 530"} className={className} style={style} role="img" aria-label={tagline ? "GIIB Global Infrastructure Investment Bank" : "GIIB"}>
      <defs>
        <clipPath id={id+"fill"}><motion.rect x={0} width={666} initial={{y:animate?510:0,height:animate?0:510}} animate={{y:0,height:510}} transition={transition(.55,2.4)}/></clipPath>
        <clipPath id={id+"shape"}><path d={G}/><path d={B} fillRule="evenodd"/><path d={TOWERS}/></clipPath>
        <clipPath id={id+"back"}><motion.rect x={0} y={0} height={530} initial={{width:animate?0:666}} animate={{width:666}} transition={transition(1.5,.9)}/></clipPath>
        <clipPath id={id+"front"}><motion.rect y={0} height={530} initial={{x:animate?666:0,width:animate?0:666}} animate={{x:0,width:666}} transition={transition(2,.9)}/></clipPath>
        <linearGradient id={id+"shine"} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".65"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <radialGradient id={id+"spark"}><stop stopColor="#fff"/><stop offset=".45" stopColor="#ffefbf"/><stop offset="1" stopColor={GOLD} stopOpacity="0"/></radialGradient>
        <path id={id+"orbit"} d="M 17 297 C 17 195 649 195 649 297 C 649 395 17 395 17 297"/>
      </defs>
      <g clipPath={"url(#"+id+"back)"} fill={GOLD}><path d={REAR}/></g>
      <g fill="none" stroke={GOLD} strokeWidth={2}>
        <motion.path d={TOWERS} initial={{pathLength:animate?0:1}} animate={{pathLength:1}} transition={transition(.2,1)}/>
        <motion.path d={G} initial={{pathLength:animate?0:1}} animate={{pathLength:1}} transition={transition(.45,1.3)}/>
        <motion.path d={B} fillRule="evenodd" initial={{pathLength:animate?0:1}} animate={{pathLength:1}} transition={transition(.6,1.3)}/>
      </g>
      <g clipPath={"url(#"+id+"fill)"}><g fill={WHITE}><path d={G}/><path d={B} fillRule="evenodd"/><path d={TOWERS}/></g><path d={CAPS} fill={GOLD}/></g>
      {animate && <g clipPath={"url(#"+id+"shape)"}><motion.rect y={0} width={95} height={510} fill={"url(#"+id+"shine)"} initial={{x:-120}} animate={{x:[-120,700,700]}} transition={{duration:6,delay:3,repeat:Infinity,times:[0,.6,1],ease:"linear"}}/></g>}
      <g clipPath={"url(#"+id+"front)"} fill={GOLD}><path d={FRONT}/></g>
      {animate && <circle r={9} fill={"url(#"+id+"spark)"} visibility="hidden"><set attributeName="visibility" to="visible" begin="3s"/><animateMotion dur="7s" begin="3s" repeatCount="indefinite"><mpath href={"#"+id+"orbit"}/></animateMotion></circle>}
      {tagline && <motion.g initial={{opacity:animate?0:1,y:animate?12:0}} animate={{opacity:1,y:0}} transition={transition(2.6,.8)}>
        <g stroke={GOLD} strokeWidth={4} fill="none"><path d="M23 555 H290 M376 555 H643"/><circle cx={333} cy={555} r={26}/><ellipse cx={333} cy={555} rx={13} ry={26}/><path d="M307 555 H359 M312 541 H354 M312 569 H354"/></g>
        <g fill={WHITE} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="500"><text x={333} y={630} fontSize={34} letterSpacing={3.3}>GLOBAL INFRASTRUCTURE</text><text x={333} y={674} fontSize={34} letterSpacing={5}>INVESTMENT BANK</text></g>
      </motion.g>}
    </svg>
  );
}

export function GiibMini({size=32}: {size?:number}) {
  return <img src="/g0dy098g/logo-mark-white-gold.svg" alt="" aria-hidden="true" width={size} height={size} className="shrink-0"/>;
}
