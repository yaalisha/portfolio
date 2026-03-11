import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#174a43",
        moss: "#1e5c53",
        sage: "#2a7568",
        fern: "#3d9485",
        mist: "#6db8ac",
        parchment: "#f5f0e8",
        cream: "#ede5d4",
        linen: "#e4dcc8",
        gold: "#c9a84c",
        "gold-lt": "#e8c97a",
        ink: "#0a1f1c",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
