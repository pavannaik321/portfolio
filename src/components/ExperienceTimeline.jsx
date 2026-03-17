"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

export default function ExperienceTimeline() {
  const [showAll, setShowAll] = useState(false);

  const experiences = [
    {
      active: true,
      role: "SDE",
      company: "Colour Moon Technologies Pvt Ltd",
      location: "Vishakhapatnam · On-site",
      date: "Sep 2025 – Present",
      skills: "Node.js · React · AWS · REST / GraphQL",
      points: [
        "Designed and developed scalable server-side applications using Node.js.",
        "Built RESTful and GraphQL APIs for web and mobile platforms.",
        "Worked with SQL & NoSQL databases and optimized performance.",
        "Handled deployments, monitoring, and production issues.",
      ],
    },
    {
      role: "Chief Technology Officer",
      company: "Cybomb Technologies LLP",
      location: "Chennai · Hybrid",
      date: "Sep 2024 – Sep 2025",
      skills: "Tech Leadership · Full-Stack · Flutter",
      points: [
        "Led technical strategy and managed engineering teams.",
        "Delivered end-to-end client projects and ensured profitability.",
        "Handled client acquisition and technical negotiations.",
      ],
    },
    {
      role: "Flutter Developer",
      company: "Hairwayon",
      location: "Vellore · On-site",
      date: "Jan 2025 – May 2025",
      skills: "Flutter · Real-time Systems · Blender Automation",
      points: [
        "Built real-time customer traffic tracking inside salons.",
        "Worked on Blender API automation for 3D workflows.",
      ],
    },
    {
      role: "Flutter Developer Intern",
      company: "Celebrare",
      location: "Ajmer, Rajasthan · Remote",
      date: "Aug 2024 – Jan 2025",
      skills: "Flutter · Riverpod · Provider",
      points: [
        "Built an app where you can create animated wedding cards.",
        "Worked on drag and drop functionality of the text canvas.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "DashClicks",
      location: "Fort Lauderdale, Florida · Remote",
      date: "May 2024 – Jul 2024",
      skills: "Next.js",
      points: ["Worked on Sales Funnel, InstaReports, and InstaSites modules."],
    },
    {
      role: "AI Intern",
      company: "Edu-versity",
      location: "Remote",
      date: "Nov 2023 – Jan 2024",
      skills: "Machine Learning · Neural Networks",
      points: ["Built ML projects including Breast Cancer and Spam Detection."],
    },
    {
      role: "Digital Marketing Intern",
      company: "Mood Indigo, IIT Bombay",
      location: "Delhi, India · Remote",
      date: "Aug 2022 – Jan 2023",
      skills: "SEO · Analytics",
      points: ["Worked on digital campaigns and analytics for large events."],
    },
  ];

  const visibleExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <section className="mt-20 sm:mt-32" aria-label="Experience Timeline">
      {/* TITLE */}
      <AnimatedSection>
        <div className="mb-12 sm:mb-24">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#F46C38] uppercase mb-5">
            <span className="w-8 h-px bg-[#F46C38]" />
            Career
          </span>
          <h2 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight">
            EXPERIENCE
          </h2>
          <h3 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight text-white/20">
            JOURNEY
          </h3>
        </div>
      </AnimatedSection>

      {/* TIMELINE */}
      <div className="relative space-y-6 sm:space-y-12">
        {visibleExperiences.map((exp, i) => (
          <AnimatedSection key={i} delay={i * 80}>
            <TimelineItem {...exp} />
          </AnimatedSection>
        ))}
      </div>

      {/* SHOW MORE */}
      <AnimatedSection className="mt-12 sm:mt-24 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            group flex items-center gap-3
            px-8 py-4 rounded-full
            border border-white/15
            text-white/80 font-medium text-sm
            transition-all duration-300
            hover:border-[#F46C38] hover:text-[#F46C38] hover:shadow-[0_0_20px_rgba(244,108,56,0.2)]
          "
        >
          {showAll ? "Show Less" : "Show More Experience"}
          <span
            className={`transition-transform duration-300 ${
              showAll ? "rotate-180" : ""
            }`}
          >
            ↓
          </span>
        </button>
      </AnimatedSection>
    </section>
  );
}

function TimelineItem({ role, company, location, date, skills, points, active }) {
  return (
    <div
      className={`relative rounded-2xl px-5 sm:px-10 py-6 sm:py-8 border transition-all duration-300 group
        ${
          active
            ? "bg-white/5 border-[#F46C38]/25 hover:border-[#F46C38]/50"
            : "bg-white/3 border-white/8 hover:border-white/16"
        }`}
    >
      {active && (
        <div className="absolute -top-3 left-6 sm:left-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#F46C38] text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-white blink-dot" />
            Current Role
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h4 className="text-lg sm:text-2xl font-semibold leading-snug">
            {role}
            <span className="text-white/60 font-normal"> · {company}</span>
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-white/40">
            {location} &bull; {date}
          </p>

          <ul className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2 text-white/60 text-xs sm:text-sm">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#F46C38] mt-0.5 flex-shrink-0">•</span>
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-3 sm:mt-4 text-xs text-white/40">
            <span className="text-white/60 font-medium">Tech:</span> {skills}
          </p>
        </div>
      </div>
    </div>
  );
}
