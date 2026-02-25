/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f7ef",
        ink: "#1f2937",
        accent: "#ef4444",
        panel: "#fffdf8",
      },
    },
  },
  plugins: [],
};
