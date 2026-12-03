---
title: Microtext
description: A tiny repeated line of capitals between two hairlines, as on a banknote. The only brand ornament on officer screens. Decorative.
category: Brand
---

## When to use

- Under the officer header bar, in place of the hem.
- Never for information: at 4.6px nobody is meant to read it.

## Usage

```tsx
import { Microtext } from "@/components/ui/microtext";

export function OfficerHeaderRule() {
  return <Microtext className="text-txt-on-brand/60" />;
}
```

## Notes

- `text` is repeated to fill the line and clipped at the edge.
- It is `aria-hidden` and `select-none`, so it never reaches screen readers or a copied selection.
