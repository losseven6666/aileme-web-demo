/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050510",
        panel: "#0B1026",
        line: "rgba(255,255,255,0.12)",
        cyan: "#38BDF8",
        violet: "#7C3AED",
        rose: "#F472B6",
        gold: "#ffd36a"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(73,230,255,0.18)",
        card: "0 28px 80px rgba(0,0,0,0.38)"
      }
    }
  },
  plugins: []
};
