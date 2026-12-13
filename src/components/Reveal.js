"use client";
import { useEffect } from "react";

// Fade/slide-up reveal for every section (not the hero). Works in all browsers (IntersectionObserver).
// Elements already on screen at load are left alone, so there is no flicker and no LCP impact.
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sel = "main > section:not(#top) > .wrap > *, main > section:not(#top) > p, main > section:not(#top) > .mq-wrap, main > section:not(#top) .rv, footer .wrap > *";
    const vh = innerHeight, io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const seen = new Set();
    document.querySelectorAll(sel).forEach((el) => {
      if (seen.has(el) || el.closest(".rv-init") || el.getBoundingClientRect().top < vh * 0.92) return;
      seen.add(el);
      const sibs = [...el.parentElement.children].filter((x) => x.matches?.(sel));
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 4) * 0.08}s`);
      el.classList.add("rv-init"); io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
