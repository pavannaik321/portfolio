export default function Features() {
    const items = [
        "Minimal Design",
        "Modern UI",
        "Fully Responsive",
    ];

    return (
        <section className="max-w-6xl mx-auto px-6 pb-32 grid md:grid-cols-3 gap-6">
            {items.map((item) => (
                <div
                    key={item}
                    className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
                >
                    <h3 className="text-lg font-semibold mb-2">
                        {item}
                    </h3>
                    <p className="text-sm text-[#b6b4bd]">
                        Carefully crafted layout with smooth spacing and clean typography.
                    </p>
                </div>
            ))}
        </section>
    );
}
