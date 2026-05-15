# @cyberdeck/ui

Shared cyberdeck design system for personal-planner, Projeto, and vinyl-catalog. Beige chassis, orange CTAs, cyan highlights, pane-first layouts.

## Install

```bash
npm install github:igorsantana/cyberdeck-ui#main
```

Pin a release tag for stability: `github:igorsantana/cyberdeck-ui#v0.1.0`

Local development:

```bash
npm install file:../cyberdeck-ui
```

## Tailwind v3 (Vite apps)

```ts
// tailwind.config.ts
import preset from "@cyberdeck/ui/tailwind-preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@cyberdeck/ui/dist/**/*.js",
  ],
};
```

```css
/* app entry CSS */
@import "@cyberdeck/ui/tokens.css";
@import "@cyberdeck/ui/styles.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

Add `class="dark"` on `<html>` for the charcoal screen theme.

## Tailwind v4 (Next.js)

```css
@import "tailwindcss";
@import "@cyberdeck/ui/tokens.css";
@import "@cyberdeck/ui/theme-v4.css";
@import "@cyberdeck/ui/styles.css";
```

```js
// next.config.mjs — turbopack.root required when using file: or github: deps
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  transpilePackages: ["@cyberdeck/ui"],
  experimental: { externalDir: true },
  turbopack: { root: path.resolve(__dirname, "..") },
};
```

## Components

```tsx
import { Button, Pane, AppShell, cn } from "@cyberdeck/ui";
```

- **Pane** — bordered section, no shadow (use instead of Card)
- **AppShell** — beige outer frame + dark main area
- **Button** `variant="tactile"` — inset orange hardware button

## shadcn registry

```bash
npx shadcn@latest add https://raw.githubusercontent.com/igorsantana/cyberdeck-ui/main/registry/registry.json
```

## Develop

```bash
npm install
npm run build
npm run dev
```
