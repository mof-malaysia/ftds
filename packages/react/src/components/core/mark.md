---
title: Mark
description: The FTDS mark, a bunga raya on a coin face: solid at small sizes and engraved at 96px and above. Decorative unless given a title.
category: Brand
---

## When to use

- In the header lockup beside the `ftds` wordmark, on title plates and as the app's identity in the officer shell.
- Not as a status or a category key, and never in place of the Jata Negara: FTDS doesn't claim to be the state.

## Usage

```tsx
import { Mark } from "@/components/ui/mark";

export function Lockup() {
  return (
    <a href="/" className="focus-ring flex items-center gap-3 rounded-sm">
      <Mark />
      <span className="font-wordmark text-[26px] font-semibold tracking-[0.2em] lowercase">
        ftds
      </span>
    </a>
  );
}
```

On its own, name it:

```tsx
import { Mark } from "@/components/ui/mark";

export function TitlePlate() {
  return <Mark size={160} title="FTDS" />;
}
```

## Notes

- `variant` follows `size`: engraved at 96px and above, solid below. Don't force the engraving small.
- Without a `title` the mark is hidden from screen readers; use that when the name is written beside it.
- Never set it in a shield or crest, recolour the petals or add a gradient. It is a first draft awaiting a designer's pass.
