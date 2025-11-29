/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dex-black': '#000000',
        'dex-gray': {
          900: '#111827',
          800: '#1f2937',
          500: '#6b7280',
          400: '#9ca3af',
          300: '#d1d5db',
          200: '#80858d',
        },
        'dex-cyan': {
          900: '#164e63',
          700: '#0e7490',
          600: '#676c6d',
          400: '#616768',
          300: '#566266',
        },
        'dex-blue': {
          600: '#adadad',
          400: '#919497',
        },
        'dex-purple': {
          600: '#8a888b',
          400: '#88848b',
        },
        'dex-kali': {
          blue: '#747677',
          cyan: '#818688',
          navy: '#0f1a2c',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      backgroundImage: {
        'gradient-dex': 'linear-gradient(to right, var(--dex-cyan-400), var(--dex-blue-400), var(--dex-purple-400))',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(97, 103, 104, 0.3)',
        'glow-md': '0 0 20px rgba(97, 103, 104, 0.4)',
        'glow-lg': '0 0 30px rgba(97, 103, 104, 0.5)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
