import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        raise: "rgb(var(--raise) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        royal: "rgb(var(--royal) / <alpha-value>)",
        lavender: "rgb(var(--lavender) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)",
        burnt: "rgb(var(--burnt) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        amber: "rgb(var(--amber) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        night: "rgb(var(--night) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      opacity: {
        12: "0.12",
        15: "0.15",
        45: "0.45",
        55: "0.55",
        65: "0.65",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      letterSpacing: {
        tightest: "-0.055em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(14px,-26px,0)" },
        },
        "flip-hint": {
          "0%, 100%": { transform: "rotateX(0deg)" },
          "50%": { transform: "rotateX(-14deg)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-slow": "marquee 48s linear infinite",
        "bounce-soft": "bounce-soft 1.8s ease-in-out infinite",
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        drift: "drift 9s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
