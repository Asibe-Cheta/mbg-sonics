import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#7c3aed",
          dark: "#4c1d95",
          light: "#a78bfa",
        },
      },
    },
  },
  plugins: [],
};

export default config;
