// module.exports = {
//     darkMode: 'media' , //or 'class' if you want toggle control
//     content: [ ' ./index.html '],
//     theme: {
//         extend: {},
//     },
//     plugins: [],
// };
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue,html}",
  ],
  darkMode: 'media', // or 'class'
  theme: {
    extend: {},
  },
  plugins: [],
};
