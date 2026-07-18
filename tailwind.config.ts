import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import { colors } from "./src/styles/tokens/colors";
import { spacing } from "./src/styles/tokens/spacing";
import { radius } from "./src/styles/tokens/radius";
import { typography } from "./src/styles/tokens/typography";
import { shadows } from "./src/styles/tokens/shadows";
import { animations } from "./src/styles/tokens/animations";
import { breakpoints } from "./src/styles/tokens/breakpoints";

const config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: breakpoints,
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          brand: colors.primary.DEFAULT,
          hover: colors.primary.hover,
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          brand: colors.accent.DEFAULT,
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: colors.success.DEFAULT,
        warning: colors.warning.DEFAULT,
        danger: colors.danger.DEFAULT,
      },
      borderRadius: {
        ...radius,
      },
      spacing: spacing,
      boxShadow: shadows,
      keyframes: animations.keyframes,
      animation: animations.animation,
      fontFamily: typography.fontFamily,
      fontSize: typography.fontSize as any,
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
