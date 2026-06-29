import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)"],
        display: ["var(--font-display)"],
        body: ["var(--font-body)"]
      },
      colors: {
        kali: {
          bg: "var(--bg-primary)",
          panel: "var(--bg-panel)",
          border: "var(--border)",
          accent: "var(--accent)",
          red: "var(--accent-red)",
          amber: "var(--accent-amber)"
        }
      }
    }
  },
  plugins: []
};

export default config;
