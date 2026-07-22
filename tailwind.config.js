/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#06070B',
        panel: '#0E1016',
        panel2: '#14161F',
        violet: {
          DEFAULT: '#7C6CF6',
          light: '#9C90FF',
          dark: '#5B4FD1',
        },
        cyan: {
          DEFAULT: '#35D0E0',
          light: '#6BE3EF',
        },
        amber: {
          DEFAULT: '#F2B84B',
          light: '#FFD98A',
        },
        ink: {
          hi: '#F4F5F7',
          mid: '#A0A6B4',
          low: '#5B6172',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #7C6CF6 0%, #35D0E0 100%)',
        'grad-radial-violet': 'radial-gradient(circle at 30% 20%, rgba(124,108,246,0.25), transparent 55%)',
        'grad-radial-cyan': 'radial-gradient(circle at 70% 80%, rgba(53,208,224,0.18), transparent 55%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35)',
        glow: '0 0 40px rgba(124,108,246,0.35)',
        'glow-cyan': '0 0 40px rgba(53,208,224,0.3)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 2.4s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.4 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
