import { mark_petals_path } from "@mof-malaysia/ftds-style/variants/guilloche";

/** Placeholder logo as an inline SVG data URI, so stories need no assets. */
export const logo = (text: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48" viewBox="0 0 160 48"><rect width="160" height="48" rx="8" fill="#12355B"/><text x="80" y="30" font-family="sans-serif" font-size="18" font-weight="600" fill="#fff" text-anchor="middle">${text}</text></svg>`,
  )}`;

/** Example data and placeholders shared with the page templates. */
export {
  agencies,
  brand,
  helpline,
  leadership,
  news,
  offices,
  placeholder,
} from "../../../packages/astro/src/templates/site";

/** The solid FTDS mark as a data URI: story slots take HTML, not components. */
export const markImage = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#F4F1E8" stroke="#12355B" stroke-width="7"/><path d="${mark_petals_path}" fill="#B3263A" stroke="#F4F1E8" stroke-width="2.5"/><circle cx="50" cy="50" r="7" fill="#E9B949" stroke="#F4F1E8" stroke-width="2"/></svg>`,
)}`;
