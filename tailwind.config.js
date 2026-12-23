/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#07090e',
        cyanSignal: '#38bdf8',
        waferGold: '#fbbf24',
        emeraldMint: '#34d399',
        sdcViolet: '#a78bfa',
        crimsonLaser: '#fb7185',
      },
    },
  },
  plugins: [],
};
