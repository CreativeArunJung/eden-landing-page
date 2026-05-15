import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ed",
        ink: "#221d17",
        ember: "#f97316",
        brass: "#d9983e",
        sage: "#6a7f67"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(76, 45, 14, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
