import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070B08",
          900: "#0A0F0C",
          850: "#0E1511",
          800: "#131C17",
          700: "#1A2620",
          600: "#24332B",
        },
        brand: {
          200: "#B7F7C6",
          300: "#8BF0A4",
          400: "#5EE07C",
          500: "#34D058",
          600: "#22B04A",
          700: "#17853A",
          900: "#0B3B1C",
        },
        mist: "#A2B0A6",
        dim: "#71806F",
      },
      fontFamily: {
        sans: ["Inter Tight", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: { content: "1180px" },
      boxShadow: {
        glow: "0 0 90px -20px rgba(52,208,88,.55)",
        card: "0 40px 70px -30px rgba(0,0,0,.9)",
        panel: "inset 0 1px 0 0 rgba(255,255,255,.05)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 11s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
