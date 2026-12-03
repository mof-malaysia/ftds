---
title: Hem (Astro)
description: The guilloché border strip: 12px Emas under the public header, 10px Biru Nota above a bill's total, 8px along the top of a notice. Decorative.
category: Brand
---

## When to use

- Once on a screen: under the public header, or above the total of a bill, or along the top of a notice.
- Not on officer screens, which carry only `Microtext`, and not as a divider between ordinary content.

## Usage

```astro
---
import Hem from "@/components/ui/hem.astro";
---

<div>
  <Hem height={10} class="text-brand-line" />
  <p class="flex justify-between text-[19px] font-bold tabular-nums lining-nums">
    <span>Jumlah</span>
    <span>RM 1,551.00</span>
  </p>
</div>
```

## Notes

- It fills its container's width and is drawn in the current text colour: `text-brand-gold` on Biru Dalam, `text-brand-line` on paper.
- It is hidden from screen readers and never animates.
