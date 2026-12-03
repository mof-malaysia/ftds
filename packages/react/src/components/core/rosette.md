---
title: Rosette
description: A round guilloché ornament, large or small, drawn in hairlines in the current colour. For the front door and the success seal. Decorative.
category: Brand
---

## When to use

- One large `a` rosette on the homepage plate, or the small `s` one in a seal or corner.
- Never behind body text, a form or a table.

## Usage

```tsx
import { Rosette } from "@/components/ui/rosette";

export function PlateOrnament() {
  return <Rosette size={480} className="text-brand-line opacity-45" />;
}
```

## Notes

- Lines stay 0.6px at any size and take the text colour: Biru Nota on paper, Emas on Biru Dalam.
- It is hidden from screen readers and never animates.
