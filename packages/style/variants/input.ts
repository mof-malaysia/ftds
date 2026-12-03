import { cva } from "class-variance-authority";

/**
 * Classes for input, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/input.variants.ts.
 */

/**
 * A field's surface (DESIGN.md, Inputs): white, a Tepi Kawalan stroke (2px
 * comfortable, 1px compact) and 4px corners. Add `focus-field` for focus.
 */
export const field_box_class = [
  "bg-bg-field border-2 in-data-[density=compact]:border border-otl-control rounded-md",
  "transition-colors duration-150 motion-reduce:transition-none",
];

/** A field that is a button (Select-like triggers): the surface, focus and states. */
export const field_trigger_class = [
  ...field_box_class,
  "focus-field font-normal text-txt-black-900 hover:border-otl-control-hover",
  "data-[invalid]:border-txt-danger aria-invalid:border-txt-danger",
  "disabled:bg-bg-washed disabled:text-txt-black-disabled disabled:cursor-not-allowed disabled:hover:border-otl-control",
];

/** The box around the field and its add-ons: it carries the stroke. */
export const input_box_class = [
  ...field_box_class,
  "focus-field relative outline-none",
  // Inside an invalid Field (DESIGN.md: error stroke turns Ditolak)
  "has-[input[data-invalid]]:border-txt-danger",
  "has-[input:disabled]:bg-bg-washed",
];

export const input_cva = cva(
  [
    "bg-transparent outline-none box-border rounded-[2px]",
    "placeholder:text-txt-black-500 text-txt-black-900 w-full",
    "disabled:cursor-not-allowed disabled:text-txt-black-disabled",
    "data-[has-prepend=true]:rounded-l-none data-[has-append=true]:rounded-r-none",
    "data-[has-left-icon=true]:pl-10 data-[has-right-icon=true]:pr-10",
  ],
  {
    variants: {
      size: {
        // Height excludes the box's stroke (2px comfortable, 1px compact); follows data-density
        small:
          "h-[calc(var(--ctl-h-sm)-4px)] in-data-[density=compact]:h-[calc(var(--ctl-h-sm)-2px)] px-3 text-field-sm",
        medium:
          "h-[calc(var(--ctl-h-md)-4px)] in-data-[density=compact]:h-[calc(var(--ctl-h-md)-2px)] px-3 text-field-md",
        large:
          "h-[calc(var(--ctl-h-lg)-4px)] in-data-[density=compact]:h-[calc(var(--ctl-h-lg)-2px)] px-3.5 text-field-lg",
      },
    },
    defaultVariants: {
      size: "small",
    },
  },
);

// Ink Secondary, so icons follow the theme instead of inheriting the page's text colour
export const input_icon_cva = cva(
  ["absolute top-0 bottom-0 my-auto text-txt-black-700"],
  {
    variants: {
      size: {
        small: "size-4.5",
        medium: "size-5",
        large: "size-6",
      },
      position: {
        left: "left-3",
        right: "right-3",
      },
    },
    defaultVariants: {
      position: "left",
    },
  },
);
