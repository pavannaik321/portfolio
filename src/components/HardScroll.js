"use client";
import Lenis from "@studio-freight/lenis";
import { useEffect } from "react";

export default function HardScroll() {
  useEffect(() => {
    const scrollEl = document.querySelector("[data-lenis-scroll]");

    if (!scrollEl) return;

    const lenis = new Lenis({
      wrapper: scrollEl,
      content: scrollEl.firstElementChild,
      smooth: true,
      lerp: 0.06,
      wheelMultiplier: 0.2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return null;
}
