/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#ffffff',
          muted: '#e2e6f3',
          soft: '#c5cce0',
        },
        dawn: {
          primary: '#fb7185',
          secondary: '#fbbf24',
          peach: '#fda4af',
          amber: '#fdba74',
        },
      },
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'Inter',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        serif: [
          '"Songti SC"',
          '"Noto Serif SC"',
          '"Source Han Serif SC"',
          'Georgia',
          'serif',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Cascadia Code"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      boxShadow: {
        glass:
          '0 12px 36px rgba(9, 11, 24, 0.36), inset 0 1px 0 rgba(255, 232, 224, 0.16)',
        'glass-hover':
          '0 18px 44px rgba(9, 11, 24, 0.48), inset 0 1px 0 rgba(255, 232, 224, 0.24)',
        glow: '0 8px 24px rgba(251, 113, 133, 0.32)',
      },
    },
  },
  plugins: [],
};
