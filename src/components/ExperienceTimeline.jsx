"use client";
import { useState } from "react";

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
      location: "Ajmer, Rajasthan, India · Remote",
      date: "Aug 2024 – Jan 2025",
      skills: "Flutter · Riverpod · Provider",
      points: [
        "Build an app where you can create animated wedding cards.",
        "Majorly working on drag and drop functionality of the text canvas.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "DashClicks",
      location: "Fort Lauderdale, Florida, United States · Remote",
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
    <section className="mt-32">
      {/* TITLE */}
      <div className="mb-24">
        <h2 className="text-[72px] font-extrabold leading-none tracking-tight">
          EXPERIENCE
        </h2>
        <h3 className="text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          JOURNEY
        </h3>
      </div>

      {/* TIMELINE */}
      <div className="relative space-y-20">
        {visibleExperiences.map((exp, i) => (
          <TimelineItem key={i} {...exp} />
        ))}
      </div>

      {/* SHOW MORE BUTTON */}
      <div className="mt-24 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            group flex items-center gap-3
            px-8 py-4 rounded-full
            border border-white/15
            text-white/80 font-medium
            transition-all duration-300
            hover:border-[#F46C38] hover:text-[#F46C38]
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
      </div>
    </section>
  );
}

function TimelineItem({
  role,
  company,
  location,
  date,
  skills,
  points,
  active,
}) {
  return (
    <div className="relative">
      {/* remove DOT */}
      {/* <div
        className={`absolute -left-[38px] top-2 w-4 h-4 rounded-full ${
          active ? "bg-[#F46C38]" : "bg-white/20"
        }`}
      />
      {active && (
        <div className="absolute -left-[44px] top-[-4px] w-8 h-8 rounded-full bg-[#F46C38]/20 blur-xl" />
      )}

      {/* CARD */}
      <div className="rounded-2xl px-10 py-8 bg-white/5 border border-white/10 hover:border-[#F46C38]/40 transition">
        <h4 className="text-2xl font-semibold">
          {role} · <span className="text-white/70">{company}</span>
        </h4>
        <p className="mt-1 text-sm text-white/40">
          {location} • {date}
        </p>

        <ul className="mt-6 space-y-2 text-white/60 text-sm">
          {points.map((p, i) => (
            <li key={i}>• {p}</li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-white/40">
          <span className="text-white/60">Tech:</span> {skills}
        </p>
      </div>
    </div>
  );
}
