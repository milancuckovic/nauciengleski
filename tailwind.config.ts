import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Segoe UI", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: { soft: "0 12px 35px -18px rgb(15 23 42 / 0.22)" },
    },
  },
  plugins: [typography],
} satisfies Config;
