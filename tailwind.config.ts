import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#05000D',
          card: 'rgba(22, 0, 43, 0.65)',
          purple: {
            deep: '#16002B',
            electric: '#7A00FF',
            glow: '#9D00FF',
          },
          pink: '#FF00AA',
          cyan: '#00F5FF',
          green: '#B6FF00',
          orange: '#FF5500',
          text: '#F8F8FF',
          muted: '#8A85A5',
        },
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        space: ['var(--font-space)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(122, 0, 255, 0.8))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 30px rgba(0, 245, 255, 0.9))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 245, 255, 0.5), inset 0 0 10px rgba(0, 245, 255, 0.2)',
        'neon-pink': '0 0 20px rgba(255, 0, 170, 0.5), inset 0 0 10px rgba(255, 0, 170, 0.2)',
        'neon-purple': '0 0 25px rgba(122, 0, 255, 0.6), inset 0 0 12px rgba(122, 0, 255, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config
