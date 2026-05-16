import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'DM Serif Display'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      colors: {
        shell: "#050914",
        panel: "#101c3d",
        panelSoft: "#132656",
      },
      boxShadow: {
        glow: "0 22px 45px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;
