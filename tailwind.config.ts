import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0A0F2A",
          deep: "#010A6D",
          orange: "#FF6A00",
          blue: "#2F6BFF",
          violet: "#7B61FF",
          text: "#F5F5F5",
          muted: "#A0A3BD",
          disabled: "#6B6F8A",
          card: "#111827",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #FF6A00, #7B61FF, #2F6BFF)",
        "gradient-dark": "linear-gradient(180deg, #0A0F2A, #010A6D)",
        "gradient-glow": "linear-gradient(135deg, #FF6A00, transparent)",
        "gradient-cta": "linear-gradient(135deg, #FF6A00, #7B61FF)",
      },
      boxShadow: {
        orange: "0 0 40px rgba(255, 106, 0, 0.35)",
        blue: "0 0 40px rgba(47, 107, 255, 0.35)",
        violet: "0 0 40px rgba(123, 97, 255, 0.35)",
        glow: "0 0 80px rgba(255, 106, 0, 0.2)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 106, 0, 0.4)" },
          "50%": { boxShadow: "0 0 50px rgba(255, 106, 0, 0.8)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
