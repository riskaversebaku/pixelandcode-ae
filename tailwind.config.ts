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
        canvas: "#090a09",
        surface: "#121412",
        raised: "#1b1e1b",
        ink: "#f5f6f2",
        muted: "#b8bdb5",
        line: "#303430",
        "line-strong": "#727a70",
        accent: "#c2fa43",
        "accent-ink": "#101309",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        arabic: ["var(--font-arabic)", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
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
