import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#00264B",
          deep: "#001A34",
          light: "#0A3A6B",
        },
        accent: {
          DEFAULT: "#12A66A",
          dark: "#0B7A50",
        },
        ink: "#0B2338",
        muted: "#4A5E72",
        soft: "#F4F8FB",
        line: "#E4EBF1",
        danger: "#C4462E",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "sans-serif"],
        manrope: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        floaty: "floaty 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
