/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      /* ── Fonts ──────────────────────────────────────────────── */
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter:    ["var(--font-inter)", "system-ui", "Arial", "sans-serif"],
      },

      /* ── Colours ─────────────────────────────────────────────
         Every token maps to a CSS var in globals.css :root so
         both `bg-navy-700` and `var(--navy-700)` stay in sync.
      ─────────────────────────────────────────────────────────── */
      colors: {
        navy: {
          900: "#0A1020",
          800: "#0F1A30",
          700: "#1B2A4A",
          600: "#243557",
        },
        gold: {
          DEFAULT: "#C9982A",
          light:   "#E8B84B",
          bg:      "#FBF3E3",
        },
        cream: {
          DEFAULT: "#F4F1EB",
          light:   "#FAF8F5",
          warm:    "#F9F7F2", // hospital + college-detail pages
          line:    "#E5DFD3", // accreditation strip border
        },
      },

      /* ── Type scale ──────────────────────────────────────────
         Named tokens used in components so heading sizes are
         consistent across all pages.
      ─────────────────────────────────────────────────────────── */
      fontSize: {
        // Display — hero / large page headers
        "display-2xl": ["clamp(2.5rem, 5vw, 4rem)",     { lineHeight: "1.06", letterSpacing: "-0.03em" }],
        "display-xl":  ["clamp(2rem, 4vw, 3.25rem)",    { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-lg":  ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.1",  letterSpacing: "-0.02em" }],
        // Section headings
        "heading-xl": ["2.25rem",  { lineHeight: "1.15", letterSpacing: "-0.02em" }],  // 36 px
        "heading-lg": ["1.875rem", { lineHeight: "1.2",  letterSpacing: "-0.018em" }], // 30 px
        "heading-md": ["1.5rem",   { lineHeight: "1.25", letterSpacing: "-0.015em" }], // 24 px
        "heading-sm": ["1.25rem",  { lineHeight: "1.3",  letterSpacing: "-0.012em" }], // 20 px
        // Body
        "body-lg":  ["1.125rem", { lineHeight: "1.7" }],
        "body-md":  ["1rem",     { lineHeight: "1.65" }],
        "body-sm":  ["0.875rem", { lineHeight: "1.6" }],
        // Micro
        "caption": ["0.75rem",   { lineHeight: "1.5" }],
        "eyebrow": ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
      },

      /* ── Elevation (shadow ramp) ─────────────────────────────
         Use elevation-1…5 for a deliberate depth hierarchy.
         gold-glow for CTA buttons and highlighted elements.
      ─────────────────────────────────────────────────────────── */
      boxShadow: {
        "elevation-1":  "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
        "elevation-2":  "0 4px 12px rgba(27,42,74,0.08), 0 2px 4px rgba(0,0,0,0.04)",
        "elevation-3":  "0 8px 24px rgba(27,42,74,0.10), 0 4px 8px rgba(0,0,0,0.05)",
        "elevation-4":  "0 16px 40px rgba(27,42,74,0.13), 0 8px 16px rgba(0,0,0,0.06)",
        "elevation-5":  "0 24px 64px rgba(27,42,74,0.16), 0 12px 24px rgba(0,0,0,0.08)",
        "gold-glow":    "0 4px 24px rgba(201,152,42,0.22)",
        "gold-glow-lg": "0 8px 40px rgba(201,152,42,0.28)",
      },

      /* ── Radii ───────────────────────────────────────────────
         Complete ramp; Tailwind defaults fill sm→3xl.
      ─────────────────────────────────────────────────────────── */
      borderRadius: {
        "xs":   "0.25rem",  // 4 px — tight tags
        "card": "0.875rem", // 14 px — college image cards
        "4xl":  "2rem",
        "5xl":  "2.5rem",
      },

      /* ── Motion tokens ───────────────────────────────────────
         Mirrors the CSS vars in globals.css :root so both
         Tailwind classes and inline styles use the same values.
      ─────────────────────────────────────────────────────────── */
      transitionDuration: {
        "fast":   "150ms",
        "base":   "250ms",
        "slow":   "400ms",
        "slower": "600ms",
      },
      transitionTimingFunction: {
        "premium":  "cubic-bezier(0.25, 0.1, 0.25, 1)",
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
    },
  },
  plugins: [],
}
