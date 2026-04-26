/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#f3f1ea",
          surface: "#fcfbf8",
          line: "#ddd7cb",
          text: "#1e241f",
          muted: "#667067",
          accent: "#1f7a5d",
          accentDark: "#155742",
          warm: "#c9893b",
          danger: "#b54d44"
        }
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Sora", "Manrope", "sans-serif"]
      },
      boxShadow: {
        panel: "0 18px 40px rgba(18, 28, 21, 0.08)"
      }
    }
  },
  plugins: []
};
