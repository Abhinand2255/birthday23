/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: "#651D32",
        "rose-red": "#A8324A",
        "soft-pink": "#F2B8C6",
        blush: "#FCE7EC",
        "warm-cream": "#FFF0E9",
        ivory: "#FFF9F5",
        "dark-text": "#351923",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Poppins"', "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"],
      },
      boxShadow: {
        polaroid: "0 14px 30px -8px rgba(53, 25, 35, 0.16), 0 4px 10px -2px rgba(101, 29, 50, 0.08)",
        "polaroid-hover": "0 22px 42px -10px rgba(101, 29, 50, 0.28), 0 8px 16px -4px rgba(168, 50, 74, 0.14)",
        card: "0 12px 32px -8px rgba(101, 29, 50, 0.12)",
      },
    },
  },
  plugins: [],
};
