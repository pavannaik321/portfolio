export default function ExperienceSection() {
  return (
    <section className="mt-32">
      {/* TITLE */}
      <div>
        <h2 className="text-[72px] font-extrabold leading-none tracking-tight">
          2 YEARS OF
        </h2>
        <h3 className="text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          EXPERIENCE
        </h3>
      </div>

      {/* LIST */}
      <div className="mt-20 space-y-10">
        <ExperienceCard
          active
          company="Startup Product (SaaS Platform)"
          description="Built and maintained full-stack features using React, Node.js, and MongoDB. Designed REST APIs, handled authentication, optimized database queries, and improved application performance in production."
          date="Aug 2024 – Present"
        />

        <ExperienceItem
          company="Freelance / Client Projects"
          description="Developed scalable web applications, admin dashboards, and APIs. Worked on payment integrations, role-based access control, and deployment using modern DevOps practices."
          date="Jan 2023 – Jul 2024"
        />

        <ExperienceItem
          company="Academic & Personal Projects"
          description="Implemented real-world systems including authentication flows, file uploads, analytics, and background jobs. Focused on clean architecture, reusable components, and system reliability."
          date="2022 – 2023"
        />
      </div>
    </section>
  );
}

/* ---------------- ACTIVE CARD ---------------- */

function ExperienceCard({ company, description, date, active }) {
  return (
    <div className="relative rounded-2xl px-10 py-8 bg-white/5">
      <div className="flex items-start justify-between gap-10">
        <div>
          <h4 className="text-2xl font-semibold">{company}</h4>

          <p className="mt-4 max-w-2xl text-white/50 leading-relaxed">
            {description}
          </p>

          <p className="mt-6 text-sm text-white/40">{date}</p>
        </div>

        {/* ARROW */}
        <div className="text-[#F46C38] text-xl">↗</div>
      </div>
    </div>
  );
}

/* ---------------- SIMPLE ITEM ---------------- */

function ExperienceItem({ company, description, date }) {
  return (
    <div className="relative flex items-start justify-between gap-10 px-10">
      <div>
        <h4 className="text-2xl font-semibold">{company}</h4>

        <p className="mt-4 max-w-2xl text-white/50 leading-relaxed">
          {description}
        </p>

        <p className="mt-6 text-sm text-white/40">{date}</p>
      </div>

      {/* ARROW */}
      <div className="text-[#F46C38] text-xl mt-2">↗</div>
    </div>
  );
}
