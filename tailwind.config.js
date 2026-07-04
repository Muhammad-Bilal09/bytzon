/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1150px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'purple': '#8B5CF6',
        'darkpurple': '#6D28D9',
        'lightpurple': '#C084FC',
        'brightpurple': '#A855F7',
        'softpurple': '#F3E8FF',
        'pale-purple': '#FAF5FF',
        'blue': '#3B82F6',
        'lightblue': '#EFF6FF',
        'navyblue': '#1E3A8A',
        'darkblue': '#1D4ED8',
        'bgblue': '#2563EB',
        'faqblue': '#3B82F6',
        'hoblue': '#1D4ED8',
        'btnblue': '#2563EB',
        'lightgrey': '#F4F5F6',
        'offwhite': 'rgba(255, 255, 255, 0.75)',
        'lightblack': 'rgba(0, 0, 0, 0.55)',
        'bluish': 'rgba(59, 130, 246, 0.75)',
        'testColor': 'rgba(54, 54, 54, 0.75)',
        'grey': '#909090',
        'darkgrey': '#747474',
        'bggrey': '#DDDDDD',
        'footer': 'rgba(243, 232, 255, 0.75)',
        'linegrey': "#C4C4C4"
      },
      fontSize: {
        '65xl': ['65px', { lineHeight: '1' }],
        '80xl': ['80px', { lineHeight: '6rem' }],
      },
      maxWidth: {
        '7xl': '90vw'
      }
    },
  },
  plugins: [],
}