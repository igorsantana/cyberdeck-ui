"use client";
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/tailwind/preset-v3.ts
var preset_v3_exports = {};
__export(preset_v3_exports, {
  default: () => preset_v3_default
});
module.exports = __toCommonJS(preset_v3_exports);
var import_tailwindcss_animate = __toESM(require("tailwindcss-animate"), 1);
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
  plugins: [import_tailwindcss_animate.default]
};
var preset_v3_default = preset;
//# sourceMappingURL=preset-v3.cjs.map