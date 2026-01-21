/** @type {import('tailwindcss').Config} */
module.exports = {
  // Aponta para todos os seus arquivos onde você usa classes
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        emerald: { 500: '#10B981', 600: '#059669' }, // Exemplo de cores
        amber: { 500: '#F59E0B' }
      }
    },
  },
  plugins: [],
}