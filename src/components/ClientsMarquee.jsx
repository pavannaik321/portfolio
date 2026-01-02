"use client";
import { useEffect, useRef } from "react";

const logos = [
  "/partner/Aman_internationals.png",
  "/partner/Bank_Logo.png",
  "/partner/Education_Logo.png",
  "/partner/gayatri_enterprise.png",
  "/partner/Hairwayon.svg",
  "/partner/Hospital_Logo.png",
  "/partner/realtech.jpeg",
  "/partner/konkan-specials.png",
  "/partner/kuber_group.png",
];

export default function ClientsMarquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let rafId;

    const speed = 0.3; // slower = smaller number

    const animate = () => {
      x -= speed;

      // reset when half scrolled
      if (Math.abs(x) >= track.scrollWidth / 2) {
        x = 0;
      }

      track.style.transform = `translateX(${x}px)`;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="relative mt-4 overflow-hidden">
      {/* FADE EDGES */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-black to-transparent z-10" />

      {/* MARQUEE VIEWPORT */}
      <div className="relative overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-2 py-4 will-change-transform"
        >
          {[...logos, ...logos].map((logo, i) => (
            <Logo key={i} src={logo} />
          ))}
        </div>
      </div>

      {/* TITLE */}
      <p className="mt-4 text-center text-xs uppercase tracking-widest text-white/80">
        Trusted by teams & clients
      </p>
    </section>
  );
}
function Logo({ src }) {
  return (
    <div className="flex items-center justify-center min-w-[160px] opacity-60 hover:opacity-100 transition">
      <img
        src={src}
        alt="Client logo"
        className="h-8 w-auto grayscale hover:grayscale-0 transition"
      />
    </div>
  );
}
