import { heroui } from "@heroui/theme"

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './layouts/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF9500'
        },
        secondary: {
          DEFAULT: '#d80808'
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
      // select: {
      //   trigger: {
      //     classNames: "rounded-lg h-12 border border-gray-300 bg-white hover:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200",
      //     backgroundColor: "#f9fafb",
      //     hoverBackgroundColor: "#e5e7eb",
      //   },
      // },
    },
  },

  plugins: [heroui()],
}

export default config;