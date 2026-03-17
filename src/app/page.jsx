import { Sparkles, PenTool } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import RecentProjects from "@/components/RecentProjects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CoreTechnologies from "@/components/PremiumTools";
import ClientsMarquee from "@/components/ClientsMarquee";
import HardScroll from "@/components/HardScroll";
import AnimatedSection from "@/components/AnimatedSection";

export default function Page() {
  return (
    <>
      <HardScroll />

      {/* ── Skip to main content (accessibility) ── */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#F46C38] focus:text-white focus:rounded-lg focus:text-sm"
      >
        Skip to main content
      </a>

      <main className="min-h-screen bg-[#0b0b0b] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:grid lg:grid-cols-[340px_1fr] lg:gap-24 lg:items-start">

            {/* ── LEFT SIDEBAR ── */}
            <aside className="lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:scrollbar-hide lg:pt-8 pt-[72px] pb-6 lg:pb-0">
              <Navbar />
              <ProfileCard />
              <ClientsMarquee />
            </aside>

            {/* ── RIGHT SCROLLABLE CONTENT ── */}
            <div id="hero" className="pt-6 lg:pt-10 pb-20 lg:pl-4">

              {/* HERO TEXT */}
              <AnimatedSection delay={100}>
                <h2
                  aria-label="Software Engineer"
                  className="text-[56px] sm:text-[72px] lg:text-[92px] font-extrabold leading-none tracking-tight"
                >
                  SOFTWARE
                </h2>
                <h3 className="text-[56px] sm:text-[72px] lg:text-[92px] font-extrabold leading-none tracking-tight text-white/20">
                  ENGINEER
                </h3>
                <p className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed">
                  Passionate about creating intuitive and engaging user
                  experiences. Specialize in transforming ideas into beautifully
                  crafted products.
                </p>
              </AnimatedSection>

              {/* STATS */}
              <AnimatedSection delay={200}>
                <div className="mt-10 sm:mt-14 flex flex-wrap gap-8 sm:gap-14 lg:gap-20">
                  <Stat value="+02" label="YEARS OF EXPERIENCE" />
                  <Stat value="+100" label="PROJECTS COMPLETED" />
                  <Stat value="+20" label="WORLDWIDE CLIENTS" />
                </div>
              </AnimatedSection>

              {/* SERVICES */}
              <AnimatedSection delay={300}>
                <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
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
              </AnimatedSection>

              {/* RECENT PROJECTS */}
              <div id="projects">
                <RecentProjects />
              </div>

              {/* EXPERIENCE SECTION */}
              <div id="experience">
                <ExperienceSection />
              </div>

              {/* CORE TECHNOLOGIES */}
              <CoreTechnologies />

              {/* EXPERIENCE TIMELINE */}
              <ExperienceTimeline />

              {/* CONTACT */}
              <div id="contact">
                <ContactSection />
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}

/* ── STAT ── */
function Stat({ value, label }) {
  return (
    <div>
      <p className="text-4xl sm:text-5xl font-bold gradient-text">{value}</p>
      <p className="mt-2 text-xs sm:text-sm text-white/40 tracking-wide">{label}</p>
    </div>
  );
}

/* ── SERVICE CARD ── */
function ServiceCard({ title, text, color, dark, icon: Icon }) {
  return (
    <div
      className={`
        ${color}
        relative overflow-hidden
        rounded-3xl p-5 h-[160px] sm:h-[180px]
        flex flex-col justify-between
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
        ${dark ? "text-black" : "text-white"}
      `}
    >
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,white,transparent_60%)]" />

      <div
        className={`
          w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 p-2
          backdrop-blur-md
          ${dark ? "bg-black/10" : "bg-white/15"}
        `}
      >
        <Icon size={22} className={dark ? "text-black" : "text-white"} />
      </div>

      <div>
        <h3 className="text-base sm:text-xl font-bold tracking-wide">{title}</h3>
        <p
          className={`mt-1 text-xs sm:text-sm leading-relaxed ${
            dark ? "text-black/70" : "text-white/80"
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
