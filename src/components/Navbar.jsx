"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ── Desktop Navbar ── */}
      <header className="hidden lg:flex w-full z-50 justify-center">
        <nav className="mt-6 px-6 py-3 bg-white/8 backdrop-blur rounded-full flex gap-6 text-sm font-medium">
          <NavLink href="#hero">Home</NavLink>
          <NavLink href="#projects">Work</NavLink>
          <NavLink href="#experience">About</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>
      </header>

      {/* ── Mobile Navbar ── */}
      <header
        className={`lg:hidden fixed top-0 left-0 right-0 z-50 px-5 h-[60px] flex items-center justify-between transition-all duration-300 ${
          scrolled || open
            ? "bg-[#0b0b0b]/95 backdrop-blur border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <span className="font-extrabold text-xl tracking-tight">
          PN<span className="text-[#F46C38]">.</span>
        </span>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-[#0b0b0b] flex flex-col items-center justify-center gap-10 transition-all duration-500 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {["Home", "Work", "About", "Contact"].map((item, i) => (
          <a
            key={item}
            href={`#${item === "Home" ? "hero" : item === "Work" ? "projects" : item === "About" ? "experience" : "contact"}`}
            onClick={() => setOpen(false)}
            className="mobile-nav-link text-3xl font-bold hover:text-[#F46C38] transition-colors duration-200"
            style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
          >
            {item}
          </a>
        ))}

        <div className="mt-8 flex gap-4">
          <SocialDot
            href="www.linkedin.com/in/pavannaikindia"
            label="LinkedIn"
          />
          <SocialDot href="https://github.com/pavannaik321" label="GitHub" />
        </div>
      </div>
    </>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="hover:text-[#c5ff41] transition-colors duration-200"
    >
      {children}
    </a>
  );
}

function SocialDot({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-white/50 hover:text-white transition"
    >
      {label}
    </a>
  );
}
