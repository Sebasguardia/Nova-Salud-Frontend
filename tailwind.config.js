/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // ── LIGHT THEME ──────────────────────
        light: {
          bg:       '#F7F2EA',
          card:     '#FFFFFF',
          sidebar:  '#EDE8DF',
          nav:      '#2C2C2A',
          border:   'rgba(0,0,0,0.08)',
          text:     '#2C2C2A',
          muted:    '#888780',
        },
        // ── DARK THEME ───────────────────────
        dark: {
          bg:       '#0E0E0E',
          card:     'rgba(255,255,255,0.05)',
          sidebar:  '#141414',
          nav:      'rgba(255,255,255,0.12)',
          border:   'rgba(255,255,255,0.08)',
          text:     '#FFFFFF',
          muted:    'rgba(255,255,255,0.4)',
        },
        // ── ACENTOS ──────────────────────────
        amber: {
          light:  '#FEF3C7',
          main:   '#D97706',
          dark:   '#92400E',
          gold:   '#F4C775',
        },
        success: {
          light:  '#EAF3DE',
          main:   '#3B6D11',
          dark:   '#27500A',
        },
        warning: {
          light:  '#FAEEDA',
          main:   '#854F0B',
          dark:   '#633806',
        },
        danger: {
          light:  '#FCEBEB',
          main:   '#A32D2D',
          dark:   '#791F1F',
        },
      },
      borderRadius: {
        'card':  '12px',
        'hero':  '24px',
        'modal': '16px',
      },
      boxShadow: {
        'card-light': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-dark':  '0 0 0 0.5px rgba(255,255,255,0.08)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':    'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}