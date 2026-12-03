/** THEME: change colours here (or in globals.css variables) and the whole site follows. */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)",
        forest: "rgb(var(--forest) / <alpha-value>)",
        leaf: "rgb(var(--leaf) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)",
        saffron: "rgb(var(--saffron) / <alpha-value>)",
        chili: "rgb(var(--chili) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
