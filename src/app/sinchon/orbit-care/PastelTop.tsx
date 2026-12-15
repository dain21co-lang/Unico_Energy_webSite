"use client";

import { memo, useEffect } from "react";
import { PASTEL_TOP, PASTEL_TOP_EN } from "./pastelTop";

/*
 * /sinchon/brief 파스텔 판의 윗부분(코끼리 도입부 → 메인영상 → 프롤로그 → 컨셉 → 건물 스케치)을 그대로 얹는다.
 * 스타일은 .pb 안으로 범위를 한정한 pb.css, 움직임은 pb.js가 맡는다.
 */
/* 한 번 그린 뒤에는 다시 그리지 않는다: pb.js가 바꿔 놓은 화면(도입부 닫힘 등)을 React가 되돌리지 않도록 */
const HTML = { __html: PASTEL_TOP };
const HTML_EN = { __html: PASTEL_TOP_EN };
function PastelTopInner({ en = false }: { en?: boolean }) {
  useEffect(() => {
    const w = window as unknown as { __pbLoaded?: boolean };
    if (w.__pbLoaded) return;
    w.__pbLoaded = true;
    const s = document.createElement("script");
    s.src = "/sinchon/brief/pb.js?v=7";
    document.body.appendChild(s);
  }, []);
  return (
    <>
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Syncopate:wght@700&family=IBM+Plex+Mono:wght@400&family=Noto+Serif+KR:wght@400;500;600&family=Noto+Sans+KR:wght@300;400;500&display=swap"
      />
      <link rel="stylesheet" precedence="default" href="/sinchon/brief/pb.css?v=10" />
      <div className="pb oc" suppressHydrationWarning dangerouslySetInnerHTML={en ? HTML_EN : HTML} />
    </>
  );
}

const PastelTop = memo(PastelTopInner, () => true);
export default PastelTop;

/* 새벽 장면: 해와 세 궤도가 떠오르고 코끼리 가족이 걸어가다 화면 전체가 아침이 된다 (그리기는 pb.js) */
const DAWN = {
  __html:
    '<section class="dk dawn" id="dawn" aria-label="세 세대의 코끼리 가족이 떠오르는 아침 해를 향해 걷는 장면"><div class="dstage"><canvas id="dawnc" width="10" height="10"></canvas><div class="dcap"><p class="mono">• • • THE ORBIT OF LIFE • • •</p><p class="dk1">세 세대가 함께 걷는<br>회복의 아침</p></div></div></section>',
};
const DAWN_EN = {
  __html:
    '<section class="dk dawn" id="dawn" aria-label="Three generations of an elephant family walking toward the rising sun"><div class="dstage"><canvas id="dawnc" width="10" height="10"></canvas><div class="dcap"><p class="mono">• • • THE ORBIT OF LIFE • • •</p><p class="dk1">Three generations,<br>walking into a morning of recovery</p></div></div></section>',
};
function DawnInner({ en = false }: { en?: boolean }) {
  return <div className="pb" suppressHydrationWarning dangerouslySetInnerHTML={en ? DAWN_EN : DAWN} />;
}
export const DawnScene = memo(DawnInner, () => true);
