/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/app/**/*.{js,jsx,ts,tsx}",
        "./src/components/**/*.{js,jsx,ts,tsx}",
        // Legacy paths (fallback)
        "./app/**/*.{js,jsx}",
        "./components/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "#151312",
                orange: "#F46C38",
                dark: "#0E0C0B",
                lime: "#c5ff41",
                muted: "#998f8f",
            },
            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
                inter: ["Inter", "sans-serif"],
            },
            animation: {
                marquee: "marquee 40s linear infinite",
                "marquee-reverse": "marquee-reverse 45s linear infinite",
                float: "float 5s ease-in-out infinite",
                "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
                "blink-dot": "blink-dot 1.8s ease-in-out infinite",
            },
            keyframes: {
                marquee: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-50%)" },
                },
                "marquee-reverse": {
                    "0%": { transform: "translateX(-50%)" },
                    "100%": { transform: "translateX(0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-6px)" },
                },
                "glow-pulse": {
                    "0%, 100%": { boxShadow: "0 0 16px rgba(244,108,56,0.25)" },
                    "50%": { boxShadow: "0 0 36px rgba(244,108,56,0.55)" },
                },
                "blink-dot": {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.3" },
                },
            },
        },
    },
    plugins: [],
};
