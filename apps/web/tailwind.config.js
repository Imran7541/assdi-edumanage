/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#16324F', // Deep Navy
          light: '#234a70',
          dark: '#0f2236',
        },
        secondary: {
          DEFAULT: '#0F766E', // Teal
          light: '#14998e',
          dark: '#0a524c',
        },
        accent: {
          DEFAULT: '#C29A45', // Muted Gold
          light: '#d6b366',
        },
        canvas: '#F7F9FB', // Off-white
        surface: '#FFFFFF', // Pure White
        textDark: '#1F2933', // Slate
        muted: '#5B6770', // Gray
        danger: '#9B2C2C', // Red
      },
      fontFamily: {
        sans: ['Bornomala', 'UbuntuSans', 'PublicSans', 'Noto Sans Bengali', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Bornomala', 'UbuntuSans', 'Tiro Bangla', 'Fraunces', 'Georgia', 'serif'],
        bangla: ['Bornomala', 'Noto Sans Bengali', 'Hind Siliguri', 'sans-serif'],
        serifBn: ['Bornomala', 'Tiro Bangla', 'serif'],
        latin: ['UbuntuSans', 'PublicSans', 'Fraunces', 'Georgia', 'serif'],
        english: ['UbuntuSans', 'PublicSans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Bornomala', 'UbuntuSans', 'Tiro Bangla', 'Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
