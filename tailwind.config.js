/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070A19",
        },
        brand: {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(139,92,246,0.18), 0 20px 60px rgba(2,6,23,0.65)",
        soft: "0 10px 30px rgba(2,6,23,0.45)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(800px circle at 20% 15%, rgba(124,58,237,0.32), transparent 60%), radial-gradient(700px circle at 85% 30%, rgba(59,130,246,0.22), transparent 55%), radial-gradient(900px circle at 40% 90%, rgba(16,185,129,0.10), transparent 55%)",
      },
    },
  },
  plugins: [],
};

