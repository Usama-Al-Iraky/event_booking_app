/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1e40af",
        secondary: "rgb(30 64 175 / 0.5)",
        tertiary: "#eff6ff",
        backGround: "#F2F2F2",
      },
    },
  },
  plugins: [],
};
