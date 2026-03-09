import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bti-dark': '#1B365D',
        'bti-gold': '#C5A55A',
        'bti-gold-light': '#E8D4B8',
        'archetype-visionary': '#C5A55A',
        'archetype-healer': '#D4A0A0',
        'archetype-freedom': '#2A7B88',
        'archetype-wisdom': '#1B365D',
        'archetype-spark': '#E8A838',
      },
      fontSize: {
        'body': '18px',
        'heading': '24px',
        'title': '32px',
      },
      spacing: {
        'safe': '1.5rem',
      },
    },
  },
  plugins: [],
}

export default config
