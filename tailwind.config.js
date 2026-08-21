/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f2ea",
        "paper-2": "#efe9dc",
        beige: "#e5dbc7",
        "beige-2": "#d8cbb2",
        sand: "#c8b795",
        ink: "#1d1912",
        "ink-soft": "#57503f",
        "ink-faint": "#8a8170",
        gold: "#a5844c",
        "gold-soft": "#c6ab72",
        oxblood: "#7e2e26",
        night: "#171310",
        "night-2": "#211b13",
      },
      fontFamily: {
        display: ['"Bodoni Moda"', "Georgia", "serif"],
        ui: ['"Archivo"', '"Helvetica Neue"', "sans-serif"],
        mono: ['"IBM Plex Mono"', '"Courier New"', "monospace"],
      },
      maxWidth: {
        shell: "1480px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        io: "cubic-bezier(0.65, 0.05, 0, 1)",
      },
    },
  },
  plugins: [],
};
