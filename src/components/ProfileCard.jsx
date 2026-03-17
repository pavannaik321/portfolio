export default function ProfileCard() {
  return (
    <div className="relative mt-10 flex justify-center lg:block">
      {/* Card */}
      <div className="relative w-full max-w-[340px] bg-white rounded-[32px] p-6 shadow-xl animate-float">
        {/* IMAGE */}
        <div className="rounded-[22px] overflow-hidden">
          <img
            src="/profile/pavan.jpeg"
            alt="Pavan Naik - Software Engineer"
            className="w-full h-[260px] sm:h-[280px] object-cover"
          />
        </div>

        {/* NAME */}
        <h1 className="mt-6 text-[28px] sm:text-[32px] font-extrabold text-black text-center">
          Pavan Naik
        </h1>

        {/* DESCRIPTION */}
        <p className="mt-3 text-center text-gray-600 text-base sm:text-lg leading-snug px-2 sm:px-4">
          A Software Engineer passionate about learning, experimenting, and
          building scalable software.
        </p>

        {/* SOCIAL ICONS */}
        <div className="mt-6 sm:mt-8 flex justify-center gap-4 sm:gap-6">
          <SocialIcon
            type="linkedin"
            href="https://www.linkedin.com/in/pavannaikindia"
            active
          />
          <SocialIcon type="twitter" href="https://twitter.com/pavannaik" />
          <SocialIcon
            type="instagram"
            href="https://www.instagram.com/naikpavan_5959/"
          />
          <SocialIcon type="github" href="https://github.com/pavannaik321" />
        </div>
      </div>

      {/* RESUME BUTTON */}
      <a
        href="/resume/Pavan_Naik_Resume.pdf"
        download
        target="_blank"
        rel="noopener noreferrer"
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 cursor-pointer"
      >
        <button className="border-4 border-black px-5 py-2 rounded-full cursor-pointer bg-[#F46C38] text-white text-xs font-bold hover:scale-105 hover:shadow-lg transition-all duration-200 glow-pulse">
          Resume ↓
        </button>
      </a>
    </div>
  );
}

function SocialIcon({ type, active, href }) {
  const base =
    "w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer";
  const activeStyles = active
    ? "bg-[#F46C38] text-white shadow-lg"
    : "text-[#F46C38] hover:bg-[#F46C38] hover:text-white";
  const cls = `${base} ${activeStyles}`;

  const icon = {
    linkedin: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    twitter: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12.3 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
    instagram: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" />
      </svg>
    ),
    github: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  }[type];

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={type}>
      <div className={cls}>{icon}</div>
    </a>
  );
}
