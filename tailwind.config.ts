import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7C3AED",
          hover: "#6D28D9",
          soft: "rgba(124, 58, 237, 0.12)",
          glow: "rgba(124, 58, 237, 0.3)"
        },
        // ─── Semantic text tokens ─────────────────────────────────────────
        // Use these instead of hardcoded hex values: text-ink, text-ink-muted, etc.
        ink: {
          DEFAULT: "var(--ink)",        // #37322F — headings, nav, icon labels
          body:    "var(--ink-body)",   // #49423D — section headings, quotes
          muted:   "var(--ink-muted)",  // #605A57 — body copy, captions
          subtle:  "var(--ink-subtle)", // #847971 — tertiary / pricing sub-text
          "on-dark": "var(--ink-on-dark)", // #FBFAF9 — text on dark backgrounds
        },
        // ─── Semantic surface tokens ──────────────────────────────────────
        surface: {
          DEFAULT: "var(--surface)",        // #FFFFFF — default card bg
          raised:  "var(--surface-raised)", // #FFFFFF — elevated card
          dark:    "var(--surface-dark)",   // #0A0A0A — Pro pricing card
          tinted:  "var(--surface-tinted)", // #F5F2F9 — light purple tint
        },
        // ─── Semantic border tokens ───────────────────────────────────────
        "border-warm": "var(--border-warm)",               // rgba(55,50,47,0.12)
        "border-card": "var(--border-card)",               // #E0DEDB
        "border-input": "var(--border-input)",             // #B0AAA5
      },
      fontFamily: {
        sans:  ["var(--font-onest)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "ui-serif", "serif"],
      },
      screens: {
        // Add the xs breakpoint used throughout the codebase
        xs: "480px",
      },
    }
  },
  plugins: [],
}
export default config
