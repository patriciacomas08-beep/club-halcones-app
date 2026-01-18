import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        halcones: {
          blue: "#0b1f52",
          yellow: "#f7c600",
          black: "#101010"
        }
      }
    }
  },
  plugins: []
};

export default config;
