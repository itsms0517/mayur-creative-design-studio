/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#070708",
          soft: "#0E0E10",
          card: "#121214",
          folder: "#18181A",
          border: "#232327",
          grid: "#1A1A1D",
        },
        ink: {
          DEFAULT: "#E8E8E6",
          soft: "#B5B5B2",
          dim: "#7D7D7B",
        },
        arrow: {
          DEFAULT: "#C94A29",
        },
        amber: {
          warm: "#D18D48",
          ring: "#D99A26",
          crimson: "#9F1D20",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        deck: "56rem",
        wide: "68rem",
      },
      boxShadow: {
        navActive:
          "inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(255,255,255,0.12), 0 8px 20px rgba(0,0,0,0.65)",
        folder:
          "0 40px 90px -20px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.18)",
        board: "0 24px 60px -18px rgba(0,0,0,0.85)",
      },
    },
  },
  plugins: [],
};
