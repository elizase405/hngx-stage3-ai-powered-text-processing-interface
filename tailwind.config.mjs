/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
	  animation: {
		  float: "float 3s ease-in-out infinite",
		  pulse: "pulse 3s infinite",
		  startPulse: "startPulse 1s ease-in-out infinite",
		  wiggle: "pulse 1.5s ease-in-out infinite",
	  },
	  keyframes: {
		  float: {
			  "0%, 100%": {transform: "translateY(0)"},
			  "50%": {transform: "translateY(-10px)"},
		  },
		  pulse: {
			  "0%, 100%": {transform: "scale(1)"},
			  "50%": {transform: "scale(1.05)"},
		  },
		  startPulse: {
			  "0%, 100%": {transform: "translateY(0)"},
			  "50%": {transform: "translateY(50px)"},
		  },
		  wiggle: {
			  "0%, 100%": {transform: "rotate(0deg)"},
			  "50%": {transform: "rotate(5deg)"},
		  },
	  }
    },
  },
  plugins: [],
};
