"use client";
import { useState } from "react";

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
    <section className="mt-28">
      {/* TITLE */}
      <div>
        <h3 className="text-[72px] font-extrabold leading-none tracking-tight">
          RECENT
        </h3>
        <h4 className="text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          PROJECTS
        </h4>
      </div>

      {/* LIST */}
      <div className="mt-20 space-y-10">
        {visibleProjects.map((p, i) => (
          <ProjectRow key={i} {...p} />
        ))}
      </div>

      {/* SHOW MORE */}
      <div className="mt-20 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            px-8 py-3 rounded-full
            border border-white/15
            text-sm font-medium text-white/70
            transition-all duration-300
            hover:border-[#F46C38] hover:text-[#F46C38]
          "
        >
          {showAll ? "Show Less Projects" : "Show More Projects"}
        </button>
      </div>
    </section>
  );
}

function ProjectRow({ image, title, subtitle, active }) {
  return (
    <div
      className={`relative rounded-2xl px-8 py-6 flex items-center justify-between transition
        ${active ? "bg-white/5" : "bg-transparent hover:bg-white/5"}
      `}
    >
      {/* LEFT */}
      <div className="flex items-center gap-8">
        {/* IMAGE */}
        <div className="w-[96px] h-[96px] rounded-xl overflow-hidden bg-[#1a1a1a]">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>

        {/* TEXT */}
        <div>
          <h5 className="text-[28px] font-semibold leading-none">{title}</h5>
          <p className="mt-3 max-w-2xl text-sm text-white/50 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* ARROW */}
      <div className="text-[#F46C38] text-xl">↗</div>
    </div>
  );
}
