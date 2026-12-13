/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { bg0: "#04111f", bg1: "#051628", band: "#071d35", card: "#142434", card2: "#0f1e2d", panel: "#0a1828", sky: "#a8e8ff", cyan: "#00bdeb", gold: "#f5c542", mute: "#9fb0c3", rule: "rgba(255,255,255,.09)", "a-ink": "#0f1b2b", "a-mute": "#5b6b7d", "a-line": "#dde3ea", "a-bg": "#f1f4f8", "a-accent": "#0b84b5", "a-ok": "#0e8a4f", "a-bad": "#c0392b" },
      fontFamily: {
        sans: ["var(--f-sans)", "Cairo", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--f-serif)", "Cairo", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
