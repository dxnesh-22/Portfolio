/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00f0ff',
        'electric-blue': '#00a6ff',
        'deep-blue': '#0051ff',
        'cosmic-purple': '#9333ea',
        'cosmic-violet': '#7928ca',
        'void-black': '#03050d',
        'card-glass': 'rgba(6, 11, 25, 0.6)',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
        kanji: ['"Noto Serif JP"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 25px rgba(0, 240, 255, 0.6), 0 0 10px rgba(0, 240, 255, 0.3)',
        'neon-blue': '0 0 30px rgba(0, 166, 255, 0.7), 0 0 12px rgba(0, 166, 255, 0.4)',
        'neon-pill': '0 0 15px rgba(0, 240, 255, 0.5)',
        'card-glow': '0 8px 32px 0 rgba(0, 166, 255, 0.15)',
      },
      dropShadow: {
        'neon': '0 0 15px rgba(0, 240, 255, 0.75)',
        'neon-subtle': '0 0 8px rgba(0, 240, 255, 0.4)',
        'text-glow': '0 0 20px rgba(0, 166, 255, 0.8)',
        'purple-glow': '0 0 25px rgba(147, 51, 234, 0.6)',
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'spin-reverse-slow': 'spin-reverse 80s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
