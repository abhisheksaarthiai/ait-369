/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        inter:   ['Inter', 'sans-serif'],
      },
      colors: {
        navy:    '#0d1b2a',
        navy2:   '#152434',
        navy3:   '#1e3250',
        blue:    '#29abe2',
        'blue-d':'#1890c8',
        text2:   '#374f66',
        text3:   '#6b8ca8',
        border:  '#dde4ed',
        border2: '#c8d4e0',
        bg2:     '#f7f9fc',
        bg3:     '#eef2f7',
      },
      spacing: {
        'nav': '68px',
      },
      boxShadow: {
        'sh2': '0 8px 24px rgba(13,27,42,.10), 0 2px 8px rgba(13,27,42,.06)',
        'sh3': '0 16px 48px rgba(13,27,42,.12), 0 4px 16px rgba(13,27,42,.08)',
        'shb': '0 8px 32px rgba(41,171,226,.22)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      animation: {
        'float':      'floatY 6s ease-in-out infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'float-mid':  'floatMid 4s ease-in-out infinite',
        'marquee':    'marquee 22s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'orb':        'orb 7s ease-in-out infinite',
        'panel-in':   'panelIn .3s ease',
      },
      keyframes: {
        floatY:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        floatSlow: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-7px)'  } },
        floatMid:  { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-5px)'  } },
        marquee:   { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'pulse-ring': { '0%,100%': { boxShadow: '0 0 0 0 rgba(41,171,226,.5)' }, '50%': { boxShadow: '0 0 0 6px rgba(41,171,226,0)' } },
        orb:       { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.08)' } },
        panelIn:   { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      transitionTimingFunction: {
        'ease-out-custom': 'cubic-bezier(.4,0,.2,1)',
      },
    },
  },
  plugins: [],
}
