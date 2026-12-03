/**
 * Classes for site search, shared by the React and Astro components so both
 * stacks render the same. Edit here, not in the component. The registry
 * installs this file as components/ui/site-search.variants.ts.
 */

/**
 * The field: a Dakwat stroke (2px, 1px in compact like every field), joined to
 * the button (DESIGN.md, Search).
 */
export const search_box_class =
  "rounded-r-none border-r-0 border-txt-black-900 in-data-[density=compact]:border-r-0";

/** The 56px search sets what you type at 19px. Goes on the field's box. */
export const search_text_class =
  "[&_input]:text-[1.1875rem] in-data-[density=compact]:[&_input]:text-field-lg";

/** A popular search beneath the field: a pill chip, the one pill in the system. */
export const search_chip_class =
  "focus-ring inline-flex h-9 items-center rounded-full border border-otl-control bg-bg-white px-3.5 text-body-md text-txt-black-900 no-underline hover:underline";
