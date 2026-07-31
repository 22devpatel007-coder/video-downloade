/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#22C55E',
          hover: '#16A34A',
        },
        accent: '#EAB308',
        success: '#16A34A',
        error: '#DC2626',
        warning: '#F59E0B',
        surface: {
          light: '#FFFFFF',
          dark: '#0F0F0F',
          'card-dark': '#181818',
        },
        border: {
          light: '#E5E7EB',
          dark: '#2A2A2A',
        },
        text: {
          'primary-light': '#111827',
          'secondary-light': '#6B7280',
          'primary-dark': '#F9FAFB',
          'secondary-dark': '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        btn: '12px',
        card: '16px',
        input: '12px',
        modal: '20px',
      },
      maxWidth: {
        page: '1280px',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [],
};