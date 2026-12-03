import { cva } from "class-variance-authority";

/**
 * Classes for tag, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/tag.variants.ts.
 */

export const tag_cva = cva(
  [
    "font-body inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap",
    // A rectangle with 3px corners and a 1px edge tinted from its own hue
    "rounded-tag border text-label-compact",
    "[&>svg]:size-[15px] [&>svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "bg-bg-washed border-otl-gray-200 text-txt-black-700",
        primary: "bg-bg-primary-100 border-otl-primary-200 text-bg-primary-600",
        success: "bg-bg-success-50 border-otl-success-200 text-txt-success",
        danger: "bg-bg-danger-50 border-otl-danger-200 text-txt-danger",
        warning: "bg-bg-warning-50 border-otl-warning-200 text-txt-warning",
      },
      size: {
        small: "h-6 px-2",
        medium: "h-7 pl-2 pr-2.5 in-data-[density=compact]:h-6",
        large: "h-8 px-3 in-data-[density=compact]:h-7",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  },
);
