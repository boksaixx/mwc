/* 앱과 음성 생성 스크립트가 함께 쓰는 함수 */
(function (root) {
  function fill(text, c) {
    return String(text)
      .replace(/\{VPFP\}/g, c.vpFullPr || c.vpPr).replace(/\{VPF\}/g, c.vpFull || c.vpEn).replace(/\{VPK\}/g, c.vpKo).replace(/\{VPP\}/g, c.vpPr).replace(/\{VP\}/g, c.vpEn)
      .replace(/\{MEP\}/g, c.mePr).replace(/\{ME\}/g, c.meEn).replace(/\{HALL\}/g, c.hall);
  }
  /* 음성으로 읽을 때 더 자연스럽게 */
  function spoken(t) {
    return t.replace(/LG U\+/g, "L G U plus").replace(/U\+/g, "U plus").replace(/MWC/g, "M W C")
      .replace(/B2B/g, "B to B").replace(/\bPR\b/g, "P R").replace(/\bVIP\b/g, "V I P").replace(/\bAI\b/g, "A I")
      .replace(/5G/g, "five G").replace(/Fira Gran Via/g, "Fira Gran Via").replace(/Hong-geun/g, "Hong Gun").replace(/\bROI\b/g, "R O I");
  }
  root.MWC_COMMON = { fill: fill, spoken: spoken };
})(typeof window !== "undefined" ? window : globalThis);
