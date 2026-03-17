import AnimatedSection from "@/components/AnimatedSection";

export default function CoreTechnologies() {
  const techs = [
    {
      active: true,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      name: "JavaScript",
      desc: "Programming Language",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      name: "TypeScript",
      desc: "Typed JavaScript",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      name: "React",
      desc: "Frontend Library",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      name: "Next.js",
      desc: "React Framework",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      name: "Node.js",
      desc: "Backend Runtime",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      name: "MongoDB",
      desc: "NoSQL Database",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      name: "Docker",
      desc: "Containerization",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      name: "AWS",
      desc: "Cloud Platform",
    },
  ];

  return (
    <section className="mt-20 sm:mt-32" aria-label="Core Technologies">
      {/* TITLE */}
      <AnimatedSection>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#F46C38] uppercase mb-5">
          <span className="w-8 h-px bg-[#F46C38]" />
          Tech Stack
        </span>
        <h2 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight">
          CORE
        </h2>
        <h3 className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          TECHNOLOGIES
        </h3>
      </AnimatedSection>

      {/* GRID */}
      <div className="mt-10 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-24 gap-y-4 sm:gap-y-10 max-w-4xl">
        {techs.map((tech, i) => (
          <AnimatedSection key={tech.name} delay={i * 60}>
            <TechCard {...tech} />
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

function TechCard({ icon, name, desc, active }) {
  return (
    <div
      className={`flex items-center gap-4 sm:gap-6 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 transition-all duration-300 group cursor-default
        ${active ? "bg-white/5" : "hover:bg-white/5"}
      `}
    >
      {/* ICON */}
      <div className="w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] rounded-xl bg-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
        <img
          src={icon}
          alt={`${name} logo`}
          className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
        />
      </div>

      {/* TEXT */}
      <div>
        <h4 className="text-lg sm:text-xl font-semibold leading-none">{name}</h4>
        <p className="mt-1 text-xs sm:text-sm text-white/50">{desc}</p>
      </div>
    </div>
  );
}
