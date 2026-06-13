// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(200, 80%, 45%)",
        secondary: "hsl(30, 80%, 55%)",
        accent: "hsl(160, 50%, 70%)",
      },
    },
  },
  plugins: [],
};
