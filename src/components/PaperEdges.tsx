"use client";

import { useEffect } from "react";

// Pseudo-random but stable jagged values, so torn edges look the same on every load.
function edge(n: number, amp: number, seed: number) {
  const a: number[] = [];
  let s = seed;
  for (let i = 0; i <= n; i++) {
    s = (s * 9301 + 49297) % 233280;
    a.push((s / 233280) * amp);
  }
  return a;
}

export default function PaperEdges() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-torn]").forEach((el, k) => {
      const m = el.dataset.torn ?? "", N = 60, A = 1.4, pts: string[] = [];
      const t = edge(N, A, 7 + k), b = edge(N, A, 31 + k), l = edge(N, A, 53 + k), r = edge(N, A, 97 + k);
      if (m.includes("t")) t.forEach((v, i) => pts.push(`${(i / N) * 100}% ${v}%`)); else pts.push("0% 0%", "100% 0%");
      if (m.includes("r")) r.forEach((v, i) => pts.push(`${100 - v * 1.6}% ${(i / N) * 100}%`)); else pts.push("100% 100%");
      if (m.includes("b")) b.forEach((v, i) => pts.push(`${100 - (i / N) * 100}% ${100 - v}%`)); else pts.push("0% 100%");
      if (m.includes("l")) l.forEach((v, i) => pts.push(`${v * 1.6}% ${100 - (i / N) * 100}%`));
      el.style.clipPath = `polygon(${pts.join(",")})`;
    });
  }, []);
  return null;
}
