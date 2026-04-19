/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#0A0F1A',
        'primary': '#3B82F6',
        'secondary': '#6366F1',
        'accent': '#8B5CF6',
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
        'chrome': '#E2E8F0',
        'glass': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        hero: ['Inter-Black'],
        thin: ['Inter-Thin'],
      }
    },
  },
  plugins: [],
}
