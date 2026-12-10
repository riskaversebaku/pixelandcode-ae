import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#090909",
        surface: "#111111",
        raised: "#191919",
        ink: "#ffffff",
        muted: "#a8a8a8",
        line: "#292929",
        "line-strong": "#696969",
        accent: "#ff3b30",
        "accent-ink": "#090909",
      },
      fontFamily: {
        sans: ["var(--font-site)", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      transitionDuration: {
        150: "150ms",
      },
      keyframes: {
        "pixel-settle": {
          "0%": { opacity: "0", transform: "translate3d(0, 0, 0)" },
          "25%": { opacity: ".18" },
          "70%": { opacity: ".1", transform: "translate3d(-12px, 10px, 0)" },
          "100%": { opacity: "0", transform: "translate3d(-28px, 15px, 0)" },
        },
      },
      animation: {
        "pixel-settle": "pixel-settle 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
