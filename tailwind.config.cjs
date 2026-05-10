/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E1116',
        surface: '#171B22',
        text: {
          DEFAULT: '#F2EFE9',
          muted: '#9CA3AF',
        },
        amber: {
          DEFAULT: '#E89F2D',
          hover: '#F2B14A',
        },
        sage: '#7BA098',
        border: '#262B34',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw + 1rem, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw + 0.5rem, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.5rem, 2.5vw + 0.5rem, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        content: '1200px',
        prose: '700px',
      },
      spacing: {
        section: '8rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.3)',
        'card-hover': '0 18px 40px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,159,45,0.12)',
        glow: '0 0 0 1px rgba(232,159,45,0.4), 0 10px 30px -10px rgba(232,159,45,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};
