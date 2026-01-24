import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0f1b2d",
        halcon: "#1f3b6f",
        sunset: "#ffb347",
      },
    },
  },
  plugins: [],
};

export default config;
