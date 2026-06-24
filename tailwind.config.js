/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6C3BFF",
        secondary: "#00D4FF",
        background: "#F8F9FF",
        card: "#FFFFFF",
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      fontFamily: {
        poppins: ["Poppins"],
        inter: ["Inter"],
      },
      borderRadius: {
        button: "18px",
        card: "24px",
        input: "16px",
        sheet: "32px",
      },
    },
  },
  plugins: [],
};
