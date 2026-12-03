---
title: Setup
description: Add FTDS to a new or existing React project: connect the registry, install the styles, then set the density.
order: 1
---

FTDS needs a React 18 or 19 project with Tailwind CSS v4, TypeScript and the `@/` import alias, set up by the shadcn CLI with its default Base UI library. It works with Next.js, Vite and any other React framework shadcn supports.

## 1. Initialise shadcn

```bash
npx shadcn@latest init
```

Keep the default `base` component library (Base UI). FTDS components don't work with a Radix setup (`--base radix`).

## 2. Add the `@ftds` namespace

Add the registry to `components.json`. The URL picks the version: `v0.1.0` pins an exact release (recommended while FTDS is below 1.0, since 0.x releases can break), `v0` follows the newest 0.x release, `latest` follows every release including majors.

```json
{
  "registries": {
    "@ftds": "https://mof-malaysia.github.io/ftds/r/v0/{name}.json"
  }
}
```

Then install by name. Dependencies (other FTDS items such as `utils`, `hooks` and icons, and npm packages) come along automatically, from the same version.

```bash
npx shadcn@latest add @ftds/ftds-init
npx shadcn@latest add @ftds/button @ftds/field @ftds/input --overwrite
```

`--overwrite` replaces files shadcn's `init` created with the same name (such as `button.tsx`).

Installing straight from GitHub also works and needs no namespace, but always pin a release tag, and sign in with `gh auth login` because GitHub limits anonymous API requests to 60 an hour: `npx shadcn@latest add mof-malaysia/ftds/button#v0.1.0`.

## 3. Import the styles

`ftds-init` writes `styles/ftds.css` (colour tokens, the light theme, the Tailwind theme and base styles) and installs `tw-animate-css`. Import them in the global CSS file, in this order, and load the Source Sans 3, Spectral and Spectral SC fonts:

```css
@import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&family=Spectral:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Spectral+SC:wght@600&display=swap");
@import "tailwindcss";
@import "tw-animate-css";
@import "../styles/ftds.css";
```

Adjust the relative path to wherever `styles/ftds.css` was written.

## 4. Where files go

| Item                                    | Installed to                     | Import from                    |
| --------------------------------------- | -------------------------------- | ------------------------------ |
| Components                              | `components/ui/<name>.tsx`       | `@/components/ui/<name>`       |
| Blocks (service screens, page sections) | `components/blocks/<name>.tsx`   | `@/components/blocks/<name>`   |
| Icons                                   | `components/ui/icons/<name>.tsx` | `@/components/ui/icons/<name>` |
| `utils` (`cn` and helpers)              | `lib/ftds/utils/`                | `@/lib/ftds/utils`             |
| `hooks`                                 | `lib/ftds/hooks/`                | `@/lib/ftds/hooks`             |
| Styles                                  | `styles/ftds.css`                | your global CSS                |

FTDS leaves shadcn's own `lib/utils.ts` alone. FTDS components use their own `cn` from `@/lib/ftds/utils`: same signature as shadcn's, but its tailwind-merge knows FTDS tokens. Use that one wherever you merge classes onto FTDS components.

## 5. Density

Citizen-facing services use the default comfortable density (16px text, 44px controls). Officer tools use compact (14px text, 32px controls): set `data-density="compact"` on the container, or use `DeskShell`, which sets it. Everything inside follows, including control heights, text sizes and spacing.

```tsx
import type { ReactNode } from "react";

export function OfficerArea({ children }: { children: ReactNode }) {
  return <div data-density="compact">{children}</div>;
}
```

## 6. Check the install

Install `@ftds/button`, render `<Button>Continue</Button>`, and check it is a navy, 44px tall button with slightly rounded corners in Source Sans 3. If it is unstyled, the CSS imports are missing or out of order; if imports fail, check the `@/` alias in `tsconfig.json` and `components.json`.
