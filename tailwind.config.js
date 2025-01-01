/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}", // This ensures that Tailwind scans your React files
    "./node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}", // Include Flowbite React components
    "./node_modules/flowbite/**/*.js", // For the Flowbite plugin (if you're using it with Tailwind)
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin'), // If you're using Flowbite's Tailwind plugin
  ],
}
