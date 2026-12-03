---
title: Tag
description: A small tinted label with an icon for the status or category of an item, such as Paid, In review or Overdue. The words carry the meaning, never colour alone.
category: Data display
---

## When to use

- Use `Tag` to show the status or category of a record: in a table cell, beside a title, on a card.
- Use `Pill` for a tag people can remove (an applied filter, a chosen recipient).
- Use `Callout` for a message about the page, and `ButtonCounter` or `TabsCounter` for a count on a button or tab.

## Usage

```tsx
import { Tag } from "@/components/ui/tag";

type Status = "paid" | "due" | "overdue" | "draft";

const tags = {
  paid: { variant: "success", label: "Paid" },
  due: { variant: "warning", label: "Due in 3 days" },
  overdue: { variant: "danger", label: "Overdue" },
  draft: { variant: "default", label: "Draft" },
} as const;

export function PaymentStatus({ status }: { status: Status }) {
  const tag = tags[status];
  return <Tag variant={tag.variant}>{tag.label}</Tag>;
}
```

| `variant`           | Use for                                              |
| ------------------- | ---------------------------------------------------- |
| `default` (default) | Neutral states and categories: Draft, Closed, Online |
| `primary`           | New or current: Submitted, Your application          |
| `success`           | Finished well: Paid, Approved, Verified              |
| `warning`           | Needs attention soon: Due in 3 days, Incomplete      |
| `danger`            | Failed or overdue: Rejected, Overdue, Payment failed |

`size` follows the density: `small` is 24px for tables and dense lists, `medium` (default) is 28px in comfortable density and 24px in compact, and `large` is 32px (28px in compact). The type is 13px in each.

## Notes

- The text must say the status on its own; colour only reinforces it. Write "Overdue", not a red tag with a date.
- Each status variant shows its own icon, hidden from screen readers: an info sign (`primary`), a tick (`success`), a clock (`warning`) and a cross (`danger`). `default` shows none. Pass `icon={false}` to hide it, or an element to replace it.
- Don't make a tag clickable; use a `Button` or `Link` for actions.
