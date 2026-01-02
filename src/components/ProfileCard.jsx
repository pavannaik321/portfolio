export default function ProfileCard() {
  return (
    <>
      <div className="relative">
        <div className="relative w-[340px] bg-white rounded-[32px] p-6 shadow-xl mt-10">
          {/* IMAGE */}
          <div className="relative">
            <div className="rounded-[22px] overflow-hidden">
              <img
                src="/profile/pavan.jpeg"
                alt="Profile"
                className="w-full h-[280px] object-cover"
              />
            </div>
          </div>

          {/* NAME */}
          <h2 className="mt-6 text-[32px] font-extrabold text-black text-center">
            Pavan Naik
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-4 text-center text-gray-600 text-lg leading-snug px-4">
            A Software Engineer passionate about learning, experimenting, and
            building scalable software.
          </p>

          {/* SOCIAL ICONS */}
          {/* SOCIAL ICONS */}
          <div className="mt-8 flex justify-center gap-6">
            <SocialIcon type="linkedin" active />
            <SocialIcon type="twitter" />
            <SocialIcon type="instagram" />
            <SocialIcon type="youtube" />
          </div>
        </div>
        {/* add a orrange colour button with resume text center add thick black outer border */}
        <a
          href="/resume/Pavan_Naik_Resume.pdf"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 cursor-pointer"
        >
          <button className="border-4 border-black px-4 py-2 rounded-full cursor-pointer bg-[#F46C38] text-white text-xs font-semibold hover:scale-105 transition">
            Resume
          </button>
        </a>
      </div>
    </>
  );
}
function SocialIcon({ type, active }) {
  const base =
    "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer";

  const activeStyles = active
    ? "bg-[#F46C38] text-white shadow-lg"
    : "text-[#F46C38] hover:bg-[#F46C38] hover:text-white";

  const cls = `${base} ${activeStyles}`;

  if (type === "linkedin")
    return (
      <div className={cls}>
        <svg
          width="28"
          height="28"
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
      </div>
    );

  if (type === "twitter")
    return (
      <div className={cls}>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12.3 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
        </svg>
      </div>
    );

  if (type === "instagram")
    return (
      <div className={cls}>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" />
        </svg>
      </div>
    );

  if (type === "youtube")
    return (
      <div className={cls}>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="4" width="20" height="16" rx="4" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" />
        </svg>
      </div>
    );
}
