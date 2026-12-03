import { cva } from "class-variance-authority";

/**
 * Classes for button, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/button.variants.ts.
 */

/** Disabled, whatever the variant: a Kertas Tua fill with Dakwat Kedua text. */
const disabled_fill =
  "disabled:bg-bg-washed disabled:border-bg-washed disabled:text-txt-black-700 disabled:hover:bg-bg-washed";

/** Secondary: transparent with a 2px Biru Nota edge and Biru Nota text. */
const outlined = [
  "bg-transparent border-2 border-bg-primary-600 text-bg-primary-600",
  "hover:bg-bg-primary-100",
  // In a brand bar (Biru Dalam): a 1px Kertas edge
  "in-data-[surface=brand]:border in-data-[surface=brand]:border-txt-on-brand/60 in-data-[surface=brand]:text-txt-on-brand",
  "in-data-[surface=brand]:hover:bg-txt-on-brand/10",
];

const danger_outlined = [
  "border-2 text-txt-danger bg-transparent",
  "hover:bg-bg-danger-50",
];

export const button_cva = cva(
  [
    "group flex select-none items-center gap-1.5 rounded-md w-fit",
    "font-body font-semibold outline-none transition disabled:cursor-not-allowed",
    "text-center active:translate-y-[0.5px]",
    // outline-solid is required: outline-2 alone keeps the base outline-none style
    "focus-ring",
  ],
  {
    variants: {
      variant: {
        "default-outline": [...outlined, disabled_fill],
        "default-ghost": [
          "bg-transparent border-2 border-transparent text-txt-black-700",
          "hover:bg-bg-washed hover:text-txt-black-900",
          "in-data-[surface=brand]:text-txt-on-brand in-data-[surface=brand]:hover:bg-txt-on-brand/10 in-data-[surface=brand]:hover:text-txt-on-brand",
          disabled_fill,
        ],
        "danger-fill": [
          "bg-bg-danger-600 border-2 border-bg-danger-600 text-txt-white",
          "hover:bg-bg-danger-700 hover:border-bg-danger-700",
          disabled_fill,
        ],
        "danger-outline": [
          ...danger_outlined,
          "border-txt-danger",
          disabled_fill,
        ],
        "danger-ghost": [
          ...danger_outlined,
          "border-transparent",
          disabled_fill,
        ],
        "primary-fill": [
          // Biru Nota with Kertas text, deepening to Biru Dalam
          "bg-bg-primary-600 border-2 border-bg-primary-600 text-txt-on-brand",
          "hover:bg-bg-primary-700 hover:border-bg-primary-700",
          disabled_fill,
        ],
        // The same outlined secondary as default-outline, kept for existing screens
        "primary-outline": [...outlined, disabled_fill],
        "primary-ghost": [
          "bg-transparent border-2 border-transparent text-bg-primary-600",
          "hover:bg-bg-primary-100",
          disabled_fill,
        ],
        unset: null,
      },

      size: {
        // Height, padding and type follow data-density (comfortable / compact)
        small: "control-sm text-label-sm",
        medium: "control-md text-label-md",
        large: "control-lg text-label-lg",
      },

      iconOnly: {
        true: "aspect-square justify-center rounded-md px-0",
        false: "",
      },
    },
    compoundVariants: [
      {
        iconOnly: true,
        size: "small",
        className: "control-square-sm",
      },
      {
        iconOnly: true,
        size: "medium",
        className: "control-square-md",
      },
      {
        iconOnly: true,
        size: "large",
        className: "control-square-lg",
      },
    ],
    defaultVariants: {
      variant: "primary-fill",
      size: "small",
      iconOnly: false,
    },
  },
);

export const button_counter_cva = cva(
  [
    "flex aspect-square shrink-0 items-center justify-center",
    "rounded-full px-1 leading-none bg-bg-primary-600 text-txt-on-brand",
    "group-disabled:bg-bg-white group-disabled:text-inherit",
  ],
  {
    variants: {
      variant: {
        // The counter inverts the fill: on-colour pill, coloured number
        "primary-fill": ["bg-txt-on-brand text-bg-primary-600"],
        "danger-fill": ["bg-txt-white text-txt-danger"],
        "default-outline": "",
        "default-ghost": "",
        "danger-outline": "",
        "danger-ghost": "",
        "primary-outline": "",
        "primary-ghost": "",
        unset: "",
      },
      size: {
        small: "h-4.5 w-4.5 text-body-sm",
        medium: "h-5 w-5 text-body-sm",
        large: "h-6 w-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary-fill",
      size: "small",
    },
  },
);

export const button_icon_cva = cva(
  "block stroke-inherit text-inherit stroke-[1.5px] shrink-0",
  {
    variants: {
      size: {
        small: "h-4 w-4",
        medium: "h-5 w-5",
        large: "h-5 w-5",
      },
    },
    defaultVariants: {
      size: "small",
    },
  },
);
