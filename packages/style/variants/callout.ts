import { cva } from "class-variance-authority";

/**
 * Classes for callout, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/callout.variants.ts.
 */

export const calloutVariants = cva(
  [
    "flex justify-between items-center gap-2",
    "p-3 rounded-md border w-full",
    "[&:has([role=definition])]:items-start",
  ],
  {
    variants: {
      variant: {
        success: "bg-bg-success-50 border-otl-success-200 text-txt-success",
        warning: "bg-bg-warning-50 border-otl-warning-200 text-txt-warning",
        info: "bg-bg-primary-100 border-otl-primary-200 text-bg-primary-600",
        danger: "bg-bg-danger-50 border-otl-danger-200 text-txt-danger",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);
