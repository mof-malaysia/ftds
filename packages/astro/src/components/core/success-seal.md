---
title: Success Seal (Astro)
description: The stamp on a completed payment or submission: a green guilloché rosette around a disc with a white tick, settling in once. Decorative.
category: Brand
---

## When to use

- At the top of a confirmation, above a heading such as "Bayaran berjaya".
- Not for in-page success messages: use a `Callout` or a `Tag`.

## Usage

```astro
---
import SuccessSeal from "@/components/ui/success-seal.astro";
---

<div class="flex flex-col items-center gap-4 text-center">
  <SuccessSeal />
  <h1 class="text-headline">Bayaran berjaya</h1>
</div>
```

## Notes

- It is hidden from screen readers, so the heading must say what succeeded.
- The settle-in is the system's one authored moment and does not run under reduced motion. Don't add confetti or loops.
