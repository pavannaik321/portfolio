export default function CoreTechnologies() {
  return (
    <section className="mt-32">
      {/* TITLE */}
      <div>
        <h2 className="text-[72px] font-extrabold leading-none tracking-tight">
          CORE
        </h2>
        <h3 className="text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          TECHNOLOGIES
        </h3>
      </div>

      {/* GRID */}
      <div className="mt-20 grid grid-cols-2 gap-x-24 gap-y-14 max-w-4xl">
        <TechCard
          active
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          name="JavaScript"
          desc="Programming Language"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
          name="TypeScript"
          desc="Typed JavaScript"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          name="React"
          desc="Frontend Library"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
          name="Next.js"
          desc="React Framework"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
          name="Node.js"
          desc="Backend Runtime"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
          name="MongoDB"
          desc="NoSQL Database"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
          name="Docker"
          desc="Containerization"
        />

        <TechCard
          icon="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg"
          name="AWS"
          desc="Cloud Platform"
        />
      </div>
    </section>
  );
}
function TechCard({ icon, name, desc, active }) {
  return (
    <div
      className={`flex items-center gap-6 rounded-2xl px-6 py-4 transition
        ${active ? "bg-white/5" : "hover:bg-white/5"}
      `}
    >
      {/* ICON */}
      <div className="w-[56px] h-[56px] rounded-xl bg-white flex items-center justify-center">
        <img src={icon} alt={name} className="w-8 h-8 object-contain" />
      </div>

      {/* TEXT */}
      <div>
        <h4 className="text-xl font-semibold leading-none">{name}</h4>
        <p className="mt-1 text-sm text-white/50">{desc}</p>
      </div>
    </div>
  );
}
