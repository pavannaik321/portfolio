"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

export default function RecentProjects() {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      image: "/projects/monitor.png",
      title: "Backend Monitoring System",
      subtitle:
        "Designed a production-grade backend monitoring system using Prometheus, Grafana, and Loki for metrics, logs, and alerting.",
      active: true,
    },
    {
      image: "/projects/tomolink.png",
      title: "TomoLink",
      subtitle:
        "Built a location-based social networking platform to connect people nearby using Next.js, Node.js, and MongoDB.",
    },
    {
      image: "/projects/maths.png",
      title: "Mathkathaa",
      subtitle:
        "Developed a high-conversion landing page for a US-based competitive math coaching platform using Next.js.",
    },
    {
      image: "/projects/nekora.png",
      title: "Nekora",
      subtitle:
        "Currently building a SaaS platform that allows users to access premium AI tools on an hourly subscription basis.",
    },
    {
      image: "/projects/gayatari.png",
      title: "Gayatari Enterprise",
      subtitle:
        "Created an e-commerce website for selling printing materials with product management and order workflows.",
    },
    {
      image: "/projects/aman_2.png",
      title: "Hotel Aman Internationals",
      subtitle:
        "Built a hotel management system with booking, room management, and admin dashboards using Next.js and MongoDB.",
    },
    {
      image: "/projects/construction.png",
      title: "Maza Construction",
      subtitle:
        "Developed a professional construction company website focused on services, projects, and client inquiries.",
    },
    {
      image: "/projects/housiehub.png",
      title: "HousieHub",
      subtitle:
        "Created an online Housie (Tambola) game where users can generate tickets and play with friends in real time.",
    },
    {
      image: "/projects/ClientWebsite.png",
      title: "Client Portfolio Website",
      subtitle:
        "Designed and developed a personal portfolio website for an MNC professional using modern web technologies.",
    },
    {
      image: "/projects/realtech.png",
      title: "RealTech CNC Machines",
      subtitle:
        "Built a business website for a CNC machine supplier with product listings and lead generation features.",
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="mt-20 sm:mt-28" aria-label="Recent Projects">
      {/* TITLE */}
      <AnimatedSection>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#F46C38] uppercase mb-5">
          <span className="w-8 h-px bg-[#F46C38]" />
          Portfolio
        </span>
        <h3 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight">
          RECENT
        </h3>
        <h4 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          PROJECTS
        </h4>
      </AnimatedSection>

      {/* LIST */}
      <div className="mt-12 sm:mt-20 space-y-6 sm:space-y-10">
        {visibleProjects.map((p, i) => (
          <AnimatedSection key={i} delay={i * 60}>
            <ProjectRow {...p} />
          </AnimatedSection>
        ))}
      </div>

      {/* SHOW MORE */}
      <AnimatedSection className="mt-12 sm:mt-20 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            px-8 py-3 rounded-full
            border border-white/15
            text-sm font-medium text-white/70
            transition-all duration-300
            hover:border-[#F46C38] hover:text-[#F46C38] hover:shadow-[0_0_20px_rgba(244,108,56,0.2)]
          "
        >
          {showAll ? "Show Less Projects" : "Show More Projects →"}
        </button>
      </AnimatedSection>
    </section>
  );
}

function ProjectRow({ image, title, subtitle, active }) {
  return (
    <div
      className={`group relative rounded-2xl px-4 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer
        ${active ? "bg-white/5" : "bg-transparent hover:bg-white/5"}
        hover:border-white/10 border border-transparent
      `}
    >
      {/* LEFT */}
      <div className="flex items-center gap-4 sm:gap-8 flex-1 min-w-0">
        {/* IMAGE */}
        <div className="w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] rounded-xl overflow-hidden bg-[#1a1a1a] flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* TEXT */}
        <div className="min-w-0">
          <h5 className="text-[18px] sm:text-[24px] lg:text-[28px] font-semibold leading-none">
            {title}
          </h5>
          <p className="mt-2 sm:mt-3 max-w-2xl text-xs sm:text-sm text-white/50 leading-relaxed line-clamp-2 sm:line-clamp-none">
            {subtitle}
          </p>
        </div>
      </div>

      {/* ARROW */}
      <div className="text-[#F46C38] text-xl flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
        ↗
      </div>
    </div>
  );
}
