/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070a0f',
          925: '#090e14',
          900: '#0b1119',
          850: '#0d141d',
          800: '#111a24',
          750: '#15202c',
          700: '#1a2734',
        },
        mist: {
          50: '#f4f8fc',
          100: '#e8eef5',
          200: '#cfdae6',
          300: '#a4b1c1',
          400: '#8593a3',
          500: '#6d7a89',
          600: '#55616f',
        },
        mint: {
          DEFAULT: '#74f2c0',
          bright: '#9bffd8',
          deep: '#2ec98f',
          dim: '#173f33',
        },
        amber: {
          DEFAULT: '#ffcf7a',
          dim: '#3e3020',
        },
        sky: {
          DEFAULT: '#8ab8ff',
          dim: '#1c2c46',
        },
        rose: {
          DEFAULT: '#ff9a9a',
          dim: '#422426',
        },
        violet: {
          DEFAULT: '#c3a6ff',
          dim: '#2d2542',
        },
        lime: {
          DEFAULT: '#d7f77a',
          dim: '#333d1f',
        },
      },
      fontFamily: {
        display: [
          '"Space Grotesk Variable"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        sans: [
          '"Space Grotesk Variable"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono Variable"',
          'ui-monospace',
          'SFMono-Regular',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
      },
      boxShadow: {
        panel: '0 24px 80px -32px rgba(0, 0, 0, 0.9)',
        mint: '0 0 0 1px rgba(116, 242, 192, 0.25), 0 18px 60px -24px rgba(46, 201, 143, 0.35)',
      },
      animation: {
        'fade-up': 'fade-up 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'spin-slow': 'spin 2.2s linear infinite',
        'scan': 'scan 4s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        scan: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
};
