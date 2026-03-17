import AnimatedSection from "@/components/AnimatedSection";

export default function ExperienceSection() {
  return (
    <section className="mt-20 sm:mt-32" aria-label="Experience Overview">
      {/* TITLE */}
      <AnimatedSection>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#F46C38] uppercase mb-5">
          <span className="w-8 h-px bg-[#F46C38]" />
          Experience
        </span>
        <h2 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight">
          2 YEARS OF
        </h2>
        <h3 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          EXPERIENCE
        </h3>
      </AnimatedSection>

      {/* LIST */}
      <div className="mt-12 sm:mt-20 space-y-6 sm:space-y-10">
        <AnimatedSection delay={100}>
          <ExperienceCard
            active
            company="Startup Product (SaaS Platform)"
            description="Built and maintained full-stack features using React, Node.js, and MongoDB. Designed REST APIs, handled authentication, optimized database queries, and improved application performance in production."
            date="Aug 2024 – Present"
          />
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <ExperienceItem
            company="Freelance / Client Projects"
            description="Developed scalable web applications, admin dashboards, and APIs. Worked on payment integrations, role-based access control, and deployment using modern DevOps practices."
            date="Jan 2023 – Jul 2024"
          />
        </AnimatedSection>

        <AnimatedSection delay={300}>
          <ExperienceItem
            company="Academic & Personal Projects"
            description="Implemented real-world systems including authentication flows, file uploads, analytics, and background jobs. Focused on clean architecture, reusable components, and system reliability."
            date="2022 – 2023"
          />
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ── Active Card ── */
function ExperienceCard({ company, description, date }) {
  return (
    <div className="relative rounded-2xl px-6 sm:px-10 py-6 sm:py-8 bg-white/5 border border-white/8 hover:border-[#F46C38]/30 transition-all duration-300 group">
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#c5ff41] blink-dot" />
            <span className="text-xs text-[#c5ff41] font-medium tracking-wide uppercase">
              Current
            </span>
          </div>
          <h4 className="text-xl sm:text-2xl font-semibold">{company}</h4>
          <p className="mt-3 sm:mt-4 max-w-2xl text-white/50 leading-relaxed text-sm sm:text-base">
            {description}
          </p>
          <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/40">{date}</p>
        </div>
        <div className="text-[#F46C38] text-xl group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 flex-shrink-0">
          ↗
        </div>
      </div>
    </div>
  );
}

/* ── Simple Item ── */
function ExperienceItem({ company, description, date }) {
  return (
    <div className="relative flex items-start justify-between gap-6 px-4 sm:px-10 group">
      <div className="flex-1 min-w-0">
        <h4 className="text-xl sm:text-2xl font-semibold">{company}</h4>
        <p className="mt-3 sm:mt-4 max-w-2xl text-white/50 leading-relaxed text-sm sm:text-base">
          {description}
        </p>
        <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/40">{date}</p>
      </div>
      <div className="text-[#F46C38] text-xl mt-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 flex-shrink-0">
        ↗
      </div>
    </div>
  );
}
