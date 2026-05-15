"use client";

// src/tailwind/preset-v3.ts
import animate from "tailwindcss-animate";
var preset = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        chassis: {
          DEFAULT: "hsl(var(--chassis))",
          foreground: "hsl(var(--chassis-foreground))"
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        }
      },
      borderRadius: {
        lg: "var(--radius-shell)",
        md: "var(--radius)",
        sm: "calc(var(--radius) - 4px)"
      },
      fontFamily: {
        mono: [
          "ui-monospace",
          "JetBrains Mono",
          "SFMono-Regular",
          "Menlo",
          "monospace"
        ]
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        },
        "neon-flicker": {
          "0%, 18%, 22%, 25%, 53%, 57%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.45" }
        },
        "glow-breathe": {
          "0%, 100%": { boxShadow: "0 0 8px hsl(var(--accent) / 0.35)" },
          "50%": {
            boxShadow: "0 0 22px hsl(var(--accent) / 0.7), 0 0 44px hsl(var(--accent) / 0.2)"
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "neon-flicker": "neon-flicker 4s infinite",
        "glow-breathe": "glow-breathe 3s ease-in-out infinite"
      }
    }
  },
  plugins: [animate]
};
var preset_v3_default = preset;
export {
  preset_v3_default as default
};
//# sourceMappingURL=preset-v3.js.map