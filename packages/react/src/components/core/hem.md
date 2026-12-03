---
title: Hem
description: The guilloché border strip: 12px Emas under the public header, 10px Biru Nota above a bill's total, 8px along the top of a notice. Decorative.
category: Brand
---

## When to use

- Once on a screen: under the public header, or above the total of a bill, or along the top of a notice.
- Not on officer screens, which carry only `Microtext`, and not as a divider between ordinary content.

## Usage

```tsx
import { Hem } from "@/components/ui/hem";

export function BillTotal({ total }: { total: string }) {
  return (
    <div>
      <Hem height={10} className="text-brand-line" />
      <p className="flex justify-between text-[19px] font-bold lining-nums tabular-nums">
        <span>Jumlah</span>
        <span>{total}</span>
      </p>
    </div>
  );
}
```

## Notes

- It fills its container's width and is drawn in the current text colour: `text-brand-gold` on Biru Dalam, `text-brand-line` on paper.
- It is hidden from screen readers and never animates.
