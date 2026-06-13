/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        secondary: "#2563EB",
        accent: "#F59E0B",
        // Extended brand definitions for the atmospheric design system
        brand: {
          blue: {
            light: "#60A5FA",
          },
          yellow: "#FBBF24",
          pink: "#F472B6",
        },
      },

      boxShadow: {
        navbar: "0 10px 40px rgba(0,0,0,.08)",
      },

      animation: {
        float: "float 3s ease-in-out infinite",
        // New interactive layout animations used in Header & PageHero components
        "pulse-slow": "pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-slow-reverse":
          "pulse-reverse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2.5s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
        // Inverted coordinate pulsing vectors for the PageHero auras
        "pulse-reverse": {
          "0%, 100%": {
            transform: "scale(1) translate(0px, 0px)",
            opacity: "0.1",
          },
          "50%": {
            transform: "scale(1.1) translate(-20px, 15px)",
            opacity: "0.2",
          },
        },
        // High-end reflective sweep effect for primary buttons and rule highlights
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },

  plugins: [],
};
