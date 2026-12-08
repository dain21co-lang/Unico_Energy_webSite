"use client";

import { memo, useEffect } from "react";
import { PASTEL_TOP } from "./pastelTop";

/*
 * /sinchon/brief 파스텔 판의 윗부분(코끼리 도입부 → 메인영상 → 프롤로그 → 컨셉 → 건물 스케치)을 그대로 얹는다.
 * 스타일은 .pb 안으로 범위를 한정한 pb.css, 움직임은 pb.js가 맡는다.
 */
/* 한 번 그린 뒤에는 다시 그리지 않는다: pb.js가 바꿔 놓은 화면(도입부 닫힘 등)을 React가 되돌리지 않도록 */
const HTML = { __html: PASTEL_TOP };
function PastelTopInner() {
  useEffect(() => {
    const w = window as unknown as { __pbLoaded?: boolean };
    if (w.__pbLoaded) return;
    w.__pbLoaded = true;
    const s = document.createElement("script");
    s.src = "/sinchon/brief/pb.js?v=6";
    document.body.appendChild(s);
  }, []);
  return (
    <>
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Syncopate:wght@700&family=IBM+Plex+Mono:wght@400&family=Noto+Serif+KR:wght@400;500;600&family=Noto+Sans+KR:wght@300;400;500&display=swap"
      />
      <link rel="stylesheet" precedence="default" href="/sinchon/brief/pb.css?v=5" />
      <div className="pb" suppressHydrationWarning dangerouslySetInnerHTML={HTML} />
    </>
  );
}

const PastelTop = memo(PastelTopInner, () => true);
export default PastelTop;
