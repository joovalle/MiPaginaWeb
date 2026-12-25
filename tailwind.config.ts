import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        secondary: "#f5741c",
        noche: "#1f1934",
        ciruela: "#2b2148",
      },
      fontFamily: {
        sans: ['"Figtree Variable"', "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
