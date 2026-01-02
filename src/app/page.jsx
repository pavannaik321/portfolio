import { Sparkles, PenTool } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Navbar from "@/components/Navbar";
import PremiumTools from "@/components/PremiumTools";
import ProfileCard from "@/components/ProfileCard";
import RecentProjects from "@/components/RecentProjects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CoreTechnologies from "@/components/PremiumTools";
import ClientsMarquee from "@/components/ClientsMarquee";
import HardScroll from "@/components/HardScroll";

export default function Page() {
  return (
    <>
      <HardScroll />
      <main className="h-screen bg-[#0b0b0b] text-white relative overflow-hidden">
        {/* HERO */}
        <section className="max-w-[1400px] mx-auto px-10 h-full grid grid-cols-[340px_1fr] gap-24">
          {/* LEFT CARD */}
          <div className="relative pt-8">
            <Navbar />
            <ProfileCard />
            {/* Clients */}
            <ClientsMarquee />
          </div>

          {/* RIGHT SCROLLABLE CONTENT */}
          <div
            data-lenis-scroll
            className="relative h-full pl-6 overflow-y-auto pr-6 pb-10 scrollbar-hide"
          >
            {/* PUSH CONTENT DOWN, NOT THE SCROLLER */}
            <div className="pt-10">
              {/* HERO TEXT */}
              <h1 className="text-[92px] font-extrabold leading-none tracking-tight">
                SOFTWARE
              </h1>
              <h2 className="text-[92px] font-extrabold leading-none tracking-tight text-white/20">
                ENGINEER
              </h2>
              <p className="mt-8 max-w-xl text-lg text-white/60 leading-relaxed">
                Passionate about creating intuitive and engaging user
                experiences. Specialize in transforming ideas into beautifully
                crafted products.
              </p>
              {/* STATS */}
              <div className="mt-14 flex gap-20">
                <Stat value="+02" label="YEARS OF EXPERIENCE" />
                <Stat value="+100" label="PROJECTS COMPLETED" />
                <Stat value="+20" label="WORLDWIDE CLIENTS" />
              </div>
              {/* SERVICES */}
              <div className="mt-16 grid grid-cols-2 gap-8">
                <ServiceCard
                  icon={Sparkles}
                  color="bg-[#F46C38]"
                  title="FULL-STACK DEVELOPMENT"
                  text="Building scalable web apps with clean architecture and modern stacks."
                />
                <ServiceCard
                  icon={PenTool}
                  color="bg-[#C5FF41]"
                  title="UI ENGINEERING"
                  text="Pixel-perfect interfaces using React, Tailwind, and design systems."
                  dark
                />
              </div>
              {/* RECENT PROJECTS */}
              <RecentProjects />
              {/* EXPERIENCE */}
              <ExperienceSection />
              {/* PREMIUM TOOLS */}
              <CoreTechnologies />
              {/* EXPERIENCE TIMELINE */} <ExperienceTimeline />
              {/* CONTACT */}
              <ContactSection />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-5xl font-bold">{value}</p>
      <p className="mt-2 text-sm text-white/40 tracking-wide">{label}</p>
    </div>
  );
}

function ServiceCard({ title, text, color, dark, icon: Icon }) {
  return (
    <div
      className={`
        ${color}
        relative overflow-hidden
        rounded-3xl p-4 h-[180px]
        flex flex-col justify-between
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
        ${dark ? "text-black" : "text-white"}
      `}
    >
      {/* subtle shine */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,white,transparent_60%)]" />

      {/* Icon */}
      <div
        className={`
          w-12 h-12 rounded-xl flex items-center justify-center mb-4 p-2
          backdrop-blur-md
          ${dark ? "bg-black/10" : "bg-white/15"}
        `}
      >
        <Icon size={26} className={dark ? "text-black" : "text-white"} />
      </div>

      {/* Text */}
      <div>
        <h3 className="text-xl font-bold tracking-wide">{title}</h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            dark ? "text-black/70" : "text-white/80"
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
