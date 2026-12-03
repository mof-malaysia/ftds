---
title: Watermark
description: The banknote's watermark window: a feathered oval holding a pale bunga raya, for the front door and title plates. Decorative.
category: Brand
---

## When to use

- On the homepage plate (`Hero tone="plate"` places it for you) and on title plates.
- Never behind text, a form or a table.

## Usage

```tsx
import { Watermark } from "@/components/ui/watermark";

export function PlateCorner() {
  return (
    <div className="relative h-80">
      <Watermark className="absolute top-1/2 right-12 -translate-y-1/2" />
    </div>
  );
}
```

## Notes

- It is 230 × 300px; scale it with a transform (`scale-75`) rather than resizing the oval.
- It is hidden from screen readers.
