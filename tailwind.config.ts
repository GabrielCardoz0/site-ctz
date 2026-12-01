import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#002D72",
          dark: "#001B47",
          light: "#1E4FA3",
          50: "#F2F5FA",
        },
        accent: {
          DEFAULT: "#F5B400",
          dark: "#D99E00",
        },
        ink: "#14213D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
