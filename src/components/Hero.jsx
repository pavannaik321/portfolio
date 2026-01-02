export default function Hero() {
    return (
        <section className="pt-40 pb-32 flex flex-col items-center text-center px-6">
            <p className="text-sm text-[#998f8f] mb-4">
                Creative Portfolio
            </p>

            <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-tight max-w-5xl">
                Designing Digital <br />
                <span className="text-[#c5ff41]">Experiences</span>
            </h1>

            <p className="mt-6 text-[#b6b4bd] max-w-xl text-base">
                A sleek and modern portfolio template designed for creatives,
                developers, and designers who want to stand out.
            </p>

            <div className="mt-10 flex gap-4">
                <a
                    href="#"
                    className="px-6 py-3 rounded-full bg-[#c5ff41] text-black font-semibold hover:scale-105 transition"
                >
                    View Work
                </a>
                <a
                    href="#"
                    className="px-6 py-3 rounded-full border border-white/20 hover:border-white transition"
                >
                    Contact Me
                </a>
            </div>
        </section>
    );
}
