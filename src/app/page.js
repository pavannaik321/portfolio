import Image from "next/image";
// Next.js + Tailwind exact UI replica (Hero section)
// pages/index.tsx or app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-[390px] bg-gradient-to-b from-[#0f0f0f] to-black">
        {/* Top Card */}
        <div className="p-6">
          <div className="bg-white rounded-3xl p-4 text-black relative">
            <img
              src="/profile.jpg"
              alt="profile"
              className="w-full h-52 object-cover rounded-2xl"
            />
            <h2 className="text-2xl font-bold mt-4">Pavan Naik</h2>
            <p className="text-sm text-gray-600 mt-1">
              A Software Engineer who has developed countless innovative solutions.
            </p>
            <div className="flex gap-4 mt-4 text-orange-500">
              <span>🏀</span>
              <span>🐦</span>
              <span>📷</span>
              <span>▶️</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="px-6 mt-4">
          <h1 className="text-4xl font-extrabold leading-tight">
            SOFTWARE<br />
            <span className="text-gray-600">ENGINEER</span>
          </h1>
          <div className="flex gap-3 mt-4">
            <button className="bg-orange-500 px-4 py-2 rounded-full text-sm font-semibold">
              Use Template for Free
            </button>
            <button className="bg-lime-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
              More Templates
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 text-center py-10">
          <div>
            <h3 className="text-3xl font-bold">+12</h3>
            <p className="text-xs text-gray-400">YEARS OF EXPERIENCE</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">+46</h3>
            <p className="text-xs text-gray-400">PROJECTS COMPLETED</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">+20</h3>
            <p className="text-xs text-gray-400">WORLDWIDE CLIENTS</p>
          </div>
        </div>

        {/* Cards */}
        <div className="px-6 space-y-4 pb-10">
          <div className="bg-orange-500 rounded-2xl p-6 relative">
            <h3 className="text-xl font-bold">
              DYNAMIC ANIMATION,
              <br /> MOTION DESIGN
            </h3>
            <span className="absolute bottom-4 right-4 bg-white text-black w-10 h-10 flex items-center justify-center rounded-full">
              →
            </span>
          </div>

          <div className="bg-lime-400 rounded-2xl p-6 text-black relative">
            <h3 className="text-xl font-bold">
              FRAMER, FIGMA,
              <br /> WORDPRESS, REACTJS
            </h3>
            <span className="absolute bottom-4 right-4 bg-black text-white w-10 h-10 flex items-center justify-center rounded-full">
              →
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
