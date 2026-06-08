/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#e11d48",
          rose: "#fb7185",
          soft: "#fff1f2",
        },
      },
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        heartbeat: {
          "0%,100%": { transform: "scale(1)" },
          "25%": { transform: "scale(1.15)" },
          "50%": { transform: "scale(0.95)" },
          "75%": { transform: "scale(1.1)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        rise: {
          "0%": { transform: "translateY(100vh) scale(0.5)", opacity: 0 },
          "20%": { opacity: 1 },
          "100%": { transform: "translateY(-20vh) scale(1.2)", opacity: 0 },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        heartbeat: "heartbeat 1.4s ease-in-out infinite",
        wiggle: "wiggle 3s ease-in-out infinite",
        rise: "rise linear infinite",
      },
    },
  },
  plugins: [],
};
