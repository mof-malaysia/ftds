import { ComponentProps, forwardRef, ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons/check";
import { ClockIcon } from "@/components/ui/icons/clock";
import { CrossIcon } from "@/components/ui/icons/cross";
import { InfoIcon } from "@/components/ui/icons/info";
import { cn } from "@/lib/ftds/utils";
import { tag_cva } from "@/components/ui/tag.variants";

/**
 * Tag labels the status or category of an item (DESIGN.md, Tags): a pale tint
 * with a 1px edge of its own hue, an icon and the word. The word and the icon
 * carry the meaning, so status never rests on colour alone.
 *
 * Sizes follow `data-density`. `small` is 24px for tables and dense lists.
 * `medium` (the default) is 28px, 24px in compact. `large` is 32px, 28px in
 * compact. Type is 13px Label Compact in all of them.
 *
 * For a tag people can remove, use `Pill`.
 *
 * @example
 * <Tag variant="success">Paid</Tag>
 * <Tag variant="warning" icon={false}>Due in 3 days</Tag>
 */

type TagVariant = "default" | "primary" | "success" | "danger" | "warning";

interface TagProps extends ComponentProps<"span"> {
  /**
   * The icon before the word. By default each status variant shows its own (a
   * tick, a clock, a cross, an info sign) and `default` shows none. `false`
   * hides it; pass an element to replace it.
   * @default true
   */
  icon?: boolean | ReactNode;
  /** @default "default" */
  variant?: TagVariant;
  /** @default "medium" */
  size?: "small" | "medium" | "large";
}

const STATUS_ICONS = {
  default: null,
  primary: InfoIcon,
  success: CheckIcon,
  warning: ClockIcon,
  danger: CrossIcon,
};

const Tag = forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      children,
      variant = "default",
      size = "medium",
      icon = true,
      className,
      ...props
    },
    ref,
  ) => {
    const StatusIcon = STATUS_ICONS[variant];
    return (
      <span
        ref={ref}
        className={cn(tag_cva({ variant, size }), className)}
        {...props}
      >
        {icon === true
          ? StatusIcon && <StatusIcon aria-hidden />
          : icon || null}
        {children}
      </span>
    );
  },
);
Tag.displayName = "Tag";

export { Tag };
export type { TagProps };
