---
title: Success Seal
description: The stamp on a completed payment or submission: a green guilloché rosette around a disc with a white tick, settling in once. Decorative.
category: Brand
---

## When to use

- At the top of a confirmation, above a heading such as "Bayaran berjaya". `ConfirmationPanel` and the payment receipt already include it.
- Not for in-page success messages: use a `Callout` or a `Tag`.

## Usage

```tsx
import { SuccessSeal } from "@/components/ui/success-seal";

export function Paid() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <SuccessSeal />
      <h1 className="text-headline">Bayaran berjaya</h1>
    </div>
  );
}
```

## Notes

- It is hidden from screen readers, so the heading must say what succeeded.
- The settle-in is the system's one authored moment and does not run under reduced motion. Don't add confetti or loops.
