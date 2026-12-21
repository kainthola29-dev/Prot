import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#DBEAFE",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          950: "#172554",
        },
        accent: "#2563EB",
        navy: "#111827",
        slateBrand: "#64748B",
        offwhite: "#F8FAFC",
        dark: {
          bg: "#0F172A",
          card: "#1E293B",
          section: "#111827",
          border: "#334155",
          text: "#F8FAFC",
          muted: "#94A3B8",
        },
        light: {
          bg: "#F8FAFC",
          card: "#FFFFFF",
          section: "#F8FAFC",
          border: "#E2E8F0",
          text: "#111827",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-inter)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        inbio: "0 1px 3px rgba(17, 24, 39, 0.05), 0 8px 24px rgba(17, 24, 39, 0.04)",
        "inbio-hover": "0 4px 12px rgba(17, 24, 39, 0.08), 0 16px 32px rgba(17, 24, 39, 0.06)",
        "inbio-dark": "0 2px 8px rgba(0, 0, 0, 0.28), 0 12px 28px rgba(0, 0, 0, 0.22)",
        "inbio-dark-hover": "0 8px 24px rgba(0, 0, 0, 0.36)",
      },
    },
  },
  plugins: [],
};
export default config;
