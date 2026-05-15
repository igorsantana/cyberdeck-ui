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
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        "pane-in": {
          from: { opacity: "0" },
          to: { opacity: "1" }
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" }
        },
        "glow-breathe": {
          "0%, 100%": {
            boxShadow: "inset 0 0 0 1px hsl(var(--primary) / 0.25), 0 0 6px hsl(var(--primary) / 0.12)"
          },
          "50%": {
            boxShadow: "inset 0 0 0 1px hsl(var(--primary) / 0.45), 0 0 12px hsl(var(--primary) / 0.2)"
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 250ms ease-out both",
        "pane-in": "pane-in 200ms ease-out both",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
        "glow-breathe": "glow-breathe 3s ease-in-out infinite"
      },
      transitionDuration: {
        DEFAULT: "200ms"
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