"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Wraps children with a scroll-triggered reveal animation.
 * @param {string} direction - "up" | "left" | "scale"
 * @param {number} delay     - ms delay before animation plays
 */
export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const el = ref.current;
    if (!el) return;

    const cls =
      direction === "left"
        ? "reveal-left"
        : direction === "scale"
        ? "reveal-scale"
        : "reveal";

    el.classList.add(cls);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("is-visible");
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
