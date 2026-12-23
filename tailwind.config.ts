import type { Config } from "tailwindcss";

const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', '"Hanken Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        paper: token("paper"),
        surface: token("surface"),
        tint: token("tint"),
        ink: { DEFAULT: token("ink"), raised: token("ink-raised") },
        graphite: token("graphite"),
        line: token("line"),
        sage: token("sage"),
        mint: token("mint"),
        deep: { DEFAULT: token("deep"), raised: token("deep-raised") },
        "on-deep": token("on-deep"),
        signal: { DEFAULT: token("signal"), ink: token("signal-ink") },
      },
    },
  },
  plugins: [],
} satisfies Config;
