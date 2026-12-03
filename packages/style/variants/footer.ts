import { cva } from "class-variance-authority";

/**
 * Classes for footer, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/footer.variants.ts.
 */

/** The band a footer sits on. `brand` is Biru Dalam with Kertas text. */
export const footer_tones = {
  brand: "bg-bg-brand text-txt-on-brand",
  paper: "bg-bg-gray-50 text-txt-black-700",
  well: "bg-bg-washed text-txt-black-700",
};

export const footer_cva = cva(
  ["font-body text-content w-full border-t print:hidden"],
  {
    variants: {
      tone: {
        brand: [footer_tones.brand, "border-txt-on-brand/20"],
        paper: [footer_tones.paper, "border-otl-gray-200"],
        well: [footer_tones.well, "border-otl-gray-200"],
      },
    },
    defaultVariants: { tone: "brand" },
  },
);

/** `data-surface="brand"` on a brand footer, so its parts and buttons restyle. */
export const footer_surface = (tone?: keyof typeof footer_tones | null) => {
  const attributes: Record<string, string | undefined> = {
    "data-surface": (tone ?? "brand") === "brand" ? "brand" : undefined,
  };
  return attributes;
};

/* Inside a brand footer (`data-surface="brand"`), text turns Kertas */

/** Headings and the copyright line. */
export const footer_strong_class =
  "text-txt-black-900 in-data-[surface=brand]:text-txt-on-brand";

/** Meta lines such as "last updated". */
export const footer_muted_class =
  "text-txt-black-700 in-data-[surface=brand]:text-txt-on-brand/80";

/** Footer link; shared with the marketing SiteFooterLink. */
export const footer_link_class =
  "text-txt-black-700 hover:text-txt-black-900 in-data-[surface=brand]:text-txt-on-brand in-data-[surface=brand]:hover:text-txt-on-brand in-data-[surface=brand]:hover:underline";
