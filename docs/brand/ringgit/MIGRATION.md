# Migrating FTDS to Ringgit

The brief for whoever moves FTDS's code (`packages/style`, the React and Astro components, the docs) from the old look (Inter, FTDS Blue, zinc greys) to the Ringgit masterbrand.

## Sources of truth, in order

1. **`/DESIGN.md`**: the normative spec. Its frontmatter tokens are exact; its prose says where each one goes. When this brief and `DESIGN.md` disagree, `DESIGN.md` wins.
2. **`docs/brand/ringgit/stylescape.html`**: the approved board. Open it from disk. It is the visual reference for every component in section 7 ("Susun atur") and section 8 ("Lihat dekat", the close-ups). Its CSS (`:root` and the "Components" block) is a working reference implementation of buttons, inputs, tags, the header, the bill, the payment options, the success seal and the officer table.
3. **`/PRODUCT.md`**: who it's for and the anti-references.

`docs/brand/jubin/` is a different, parked direction. Don't use anything from it.

## What's decided, and what still needs the maintainer

The maintainer chose Ringgit as FTDS's look (December 2026) and asked for this transformation. That covers repointing the existing tokens' values and restyling the existing components as set out below.

**Still stop and ask** (per `CLAUDE.md`), with a recommendation, before:

- Adding any **new token**, including the ones proposed under "New tokens" below (ask once, for the whole list, at the start of Phase 1).
- Adding, renaming or removing a **prop, part or registry item**. This includes the brand components proposed in Phase 4 (`Mark`, `Hem`, `Microtext`, `Rosette`, `Watermark`, `SuccessSeal`) and new `Tag` icons, if they need a prop.
- Changing the **`Masthead`** ("Official website of the Government of Malaysia", with the Jata Negara). Ringgit doesn't claim official status and never uses the Jata, but the masthead is a government requirement for official sites. Leave it as it is, restyled only, and raise it as a question.

## Strategy

**Keep every token name; change the values.** Components use semantic classes (`bg-bg-primary-600`, `text-txt-black-700`, `bg-bg-washed`, `border-otl-control`, `focus-ring`, and so on). Repointing their values in `packages/style/styles/theme/*.css` and `tailwind.config.css` moves most of the system to Ringgit in one step, with no public API change. Restyle components only where Ringgit changes their shape or behaviour.

## Token mapping (light theme)

Hex values come from `DESIGN.md`'s frontmatter. Primitives in `theme/color.css` are space-separated RGB.

| Current semantic token                                 | Old design name | Ringgit name                                   | Value                       |
| ------------------------------------------------------ | --------------- | ---------------------------------------------- | --------------------------- |
| `--bg-gray-50` (page canvas)                           | Paper           | Kertas                                         | `#F4F1E8`                   |
| `--bg-white` (raised content, cards, dialogs)          | Sheet           | Kad                                            | `#FBF9F3`                   |
| `--bg-washed` (filter bars, sidebars, secondary areas) | Well            | Kertas Tua                                     | `#EBE6D8`                   |
| `--bg-dialog`                                          | Sheet           | Kad                                            | `#FBF9F3`                   |
| `--bg-primary-600` (primary fill)                      | FTDS Blue       | Biru Nota                                      | `#12355B`                   |
| `--bg-primary-700` (primary hover)                     | FTDS Blue Deep  | Biru Dalam                                     | `#0C2340`                   |
| `--bg-primary-50` (selection, info wash)               | Blue Wash       | Pilihan (selected row) / Maklumat Latar (info) | `#E6ECF3` / `#E1E8F1`       |
| `--txt-black-900`                                      | Ink             | Dakwat                                         | `#15171C`                   |
| `--txt-black-700`                                      | Ink Secondary   | Dakwat Kedua                                   | `#4D5561`                   |
| `--txt-black-500` (placeholder, meta)                  | Ink Tertiary    | placeholder ink                                | `#5E6573`                   |
| `--txt-primary` (links, selected text)                 | FTDS Blue       | Pautan                                         | `#1B4F8A`                   |
| `--otl-gray-200` (hairline)                            | Hairline        | Garis                                          | `#CFC8B5`                   |
| `--otl-control`                                        | Control Edge    | Tepi Kawalan                                   | `#6B7180` (solid, no alpha) |
| `--txt-danger` / `--bg-danger-50`                      | Danger          | Ditolak                                        | `#9A1C24` / `#F7E1E0`       |
| `--bg-danger-600` (destructive button)                 | Danger Fill     | Ditolak                                        | `#9A1C24` with white text   |
| `--txt-success` / `--bg-success-50`                    | Success         | Berjaya                                        | `#1E5C42` / `#E2EFE6`       |
| `--txt-warning` / `--bg-warning-50`                    | Warning         | Menunggu                                       | `#7A4C00` / `#F7EACB`       |
| `--fr-primary` (focus ring)                            | Focus Blue      | Emas                                           | `#E9B949` (see Focus below) |

- **Ramps.** Rebuild `--_primary-*`, `--_danger-*`, `--_success-*` and `--_warning-*` as 50 to 950 ramps around the values above, in the same hue, and check each step you use. Rebuild the grey ramp warm, from Kertas down to Dakwat, so that `--bg-black-*` and any `--_gray-*` still in use stay consistent with the paper.
- **Contrast.** Every text pair must keep the ratio `DESIGN.md` states; body and placeholder text need at least 4.5:1, and control strokes at least 3:1.
- **`bg-white` used as an input background.** Ringgit puts inputs, payment options and the officer table on pure white (`#FFFFFF`), not Kad. See "New tokens".

### New tokens (proposed: confirm with the maintainer before Phase 1)

- `--bg-field`: `#FFFFFF`, for input, select, combobox and option backgrounds, and for the officer table surface. Its dark value is Malam Kad.
- `--bg-brand` (Biru Dalam, `#0C2340`) and `--txt-on-brand` (Kertas): the header bar.
- `--brand-gold` (Emas), `--brand-red` (Merah Nota) and `--brand-line` (Biru Nota): the mark, the hem and guilloché only.
- Category keys `--key-1` to `--key-6`: Biru Nota, Merah Nota, Ungu Nota `#5A3D7A`, Hijau Nota `#2E7D5B`, Emas, and Nila Laut `#146B7A`. They are for keys and chips only, never text.

Ask before adding these or any other token.

## Dark theme

Repoint the Graphite primitives to the "Malam" values in `DESIGN.md` ("Dark theme"):

- **Surfaces:** canvas `#0E1520`, Kad `#161F2C`, Well `#1E2938`, hairline `#2A3546`, selection `#172840`.
- **Text and strokes:** Dakwat `#ECE7DA`, Dakwat Kedua `#B5BDC9`, control stroke `#7A8598`.
- **Primary:** `#8FB4E6` with Biru Dalam text, hovering to `#A9C6EC`.
- **Status:** success `#7ED1A4` on `#13291F`, warning `#EDB95E` on `#2B2212`, danger `#F29B9B` on `#2E1619`.

These ratios were computed, not seen. This is the least-tested part of the spec, so check it in Storybook before signing off.

## Type

- **Fonts.** In `input.tailwind.css`, replace the Inter `@import` with Source Sans 3 (400, 600, 700, italic 400), Spectral (400, 500, 600, italic 400 and 500) and Spectral SC (600). Set `--font-body` to Source Sans 3 and `--font-heading` to Spectral. Self-host instead of using Google Fonts if MOF hosting requires it; both families are under the SIL Open Font License.
- **Hierarchy utilities.** Retune them to `DESIGN.md` ("Typography"):

  | Utility              | Spec                                                      |
  | -------------------- | --------------------------------------------------------- |
  | `text-display`       | Spectral 500, clamp 56 to 96px                            |
  | `text-headline`      | Spectral 500, 48px; 32px on a phone                       |
  | `text-title`         | Spectral 500, 32px for sections, 22px for card headings   |
  | `text-content`       | Source Sans 3, 16px comfortable, 14px compact (unchanged) |
  | `text-label-compact` | Source Sans 3 600, 13px                                   |

  If you need a new utility to split "title" from "subtitle", ask first.

- **Spectral is for headings only.** It never sets a label, table cell, button or input.
- **Weights.** Labels and buttons move from 500 to **600** (`--ctl-label-*` and anything set to `font-medium`). Comfortable button and label size rises from 14px to **16px**. Compact stays at 14px.
- **Money.** Keep `tabular-nums` and add `lining-nums`.
- **Remove** the old "Three Weights Rule" (400/500/600) and every Inter-specific `cv11` feature setting.

## Shape, depth, focus, motion

- **Radius:**
  - `--radius-md` (controls) goes from 8px to **4px**.
  - `--radius-lg` (cards, dialogs) goes from 12px to **8px**.
  - Tags go from `rounded-full` to **3px**.
  - Pills stay for the homepage's popular-search chips only.
- **Shadows:** retint `--shadow-context-menu` to Float and `--shadow-dialog` to Lift, using `rgba(12, 35, 64, …)` as in `DESIGN.md`. Dialog scrims become Biru Dalam at 50%. Retire `--shadow-card` from use: cards are flat.
- **Focus:** rewrite the `focus-ring` and `focus-ring-inset` utilities to a **3px Emas outline, offset 2px, plus a 2px Dakwat ring** (`box-shadow: 0 0 0 2px <ink>`). In dark mode the inner ring is Malam Kanvas. Inputs on focus: the stroke turns Dakwat and a 3px Emas outline sits at offset 0. Never drop the inner ring: Emas alone is invisible on paper.
- **Borders are back:**
  - cards, bills, receipts and notices get a 1px Garis edge
  - inputs get a 2px Tepi Kawalan stroke in comfortable density and 1px in compact
  - buttons get a 2px border in their own fill colour
  - tags get a 1px border tinted from their own hue
- **Densities:** heights, paddings and spacing stay as they are. Only the label sizes and weights above change.
- **Motion:** unchanged (`--ease-standard`, 150 to 200ms).

## Components (what changes beyond the tokens)

Work through these against the board's section 7 and 8 close-ups. Each one ships in both densities, both themes and Bahasa Melayu and English.

- **Button** (`packages/style/variants/button.ts`):
  - Primary: Biru Nota with a 2px matching border, Kertas text, 600 weight.
  - **Secondary becomes outlined:** transparent, with a 2px Biru Nota border and Biru Nota text, filling with Maklumat Latar on hover. This replaces the old grey "Well" fill.
  - Ghost: unchanged in role.
  - Danger: Ditolak.
  - The final button of a flow is the `lg` size (52 to 56px).
- **Input**, and every field (combobox, select, date and number fields, OTP, password): white field, 2px stroke and 4px radius in comfortable density (1px stroke in compact), the label above, then the hint, then the field. Errors show a Ditolak stroke and a message with a cross icon.
- **Tag** (`variants/tag.ts`): a 28px rectangle (24px in compact) with 3px corners, a 1px tinted border, an icon and the word. The icons are a tick (Berjaya), a clock (Menunggu), a cross (Ditolak) and an info sign (Maklumat), from `packages/react/src/svg/icons`. Add missing icons with `icons:generate`. If a `Tag` needs a new prop for its icon, ask.
- **Callout / InsetText:** a pale status tint, a 1px tinted border, an icon and words. Never a side stripe.
- **Card, Panel, PaymentSummary, ConfirmationPanel:** Kad with a 1px Garis edge, 8px corners, not nested.
  - **PaymentSummary** is the bill: line items with the English name beneath each, amounts right-aligned in tabular figures, and the total in 700 weight at 19px.
  - **ConfirmationPanel** is the receipt: see the success seal in Phase 4.
- **Navbar** (React and Astro), the public header:
  - a 72px Biru Dalam bar
  - the mark and `ftds` wordmark lockup
  - Kertas nav text, with an Emas underline on hover and a 3px Emas bar along the bottom edge of the current item
  - a "Log masuk" button with a 1px Kertas edge
  - the **12px Emas guilloché hem** beneath the bar
- **AppShell / DeskShell** (officer):
  - a 56px Biru Dalam header with a microtext line in place of the hem
  - the sidebar on Kad, its current item a Pilihan fill at 600 weight with **no side stripe** (the old DeskShell rail used a 2px blue bar; remove it)
- **DataTable:**
  - the table surface is `--bg-field`
  - header cells sit above a 1px **Dakwat** rule
  - row dividers are `#E6E1D3`, rows 40px in compact
  - selected rows are Pilihan and hovered rows Kertas
  - the service column takes a 10px category key
  - status uses the new Tag
- **Tabs:** a 3px Biru Nota bar along the bottom edge of the current tab.
- **Dialog, Drawer, Sheet:** Kad with 8px corners, the Lift shadow and a Biru Dalam scrim.
- **Masthead, PhaseBanner, Footer:** restyle to the tokens only. The footer is Biru Dalam with Kertas text.
- **Marketing tier** (Hero, CTA band, feature grid, stats band, carousel): the hero becomes the note plate: a guilloché field fading in from the right third, one rosette, and the watermark window. Ornament never sits behind body text. Feature grids are not same-size icon cards. The stats band is not a hero-metric template.
- **Storybook and docs chrome** (`apps/storybook/.storybook/global.css`, `packages/astro/src/styles/preview.css`, the docs site): move them to the new fonts and tokens.

## Phases (one PR each)

1. **Tokens and fonts.** Colour primitives and semantic tokens (light and dark), fonts, radius, shadows, the focus ring, the label weight and size, and the new tokens. Most components move to Ringgit here. Check them all in Storybook before going further.
2. **Core components:** Button, Input and all fields, Tag, Callout, Card, Tabs, Dialog, and Link (underline offset 0.22em, 1px thickening to 2px on hover).
3. **App components:** DataTable, DeskShell, AppShell, PaymentSummary, ConfirmationPanel, Pagination, Stepper, FormStep, and the rest of `components/app`.
4. **Brand components.** Ask first: these are new registry items.
   - `Mark`: the solid mark from `docs/brand/ringgit/mark.svg`, plus the engraved version from the stylescape's `#mark` symbol, for 96px and above.
   - Guilloché: `Hem`, `Microtext`, `Rosette` and `Watermark` in React and Astro. They are SVG at 0.6px with `vector-effect: non-scaling-stroke`, and decorative (`aria-hidden`).
   - `SuccessSeal`: a 132px Hijau Nota rosette around a 64px disc with a tick.

   The stylescape's script that generates the guilloché is the reference. The marks are first drafts: implement them as drawn and flag them for a designer's pass.

5. **Marketing tier, docs site and guides.**
   - Rewrite `docs/guides/styling.md` to match `DESIGN.md`: the design names change from Paper, Sheet and Well to Kertas, Kad and Kertas Tua, and borders are allowed again.
   - Update every component `.md` that describes the old look.
   - Remove the migration note at the top of `DESIGN.md` and the matching sentence in `CLAUDE.md`'s reading list.

## Done means

- Light and dark themes, both densities, phone width (390px) and keyboard, checked in Storybook (React) and `storybook-astro` for every changed component.
- The Astro axe and keyboard tests pass, and every contrast ratio `DESIGN.md` states holds in the rendered UI.
- Every comfortable-density control is at least 44px tall, nothing is below 13px, and every amount uses tabular lining figures.
- No component uses a raw Tailwind palette colour, Inter, a coloured side stripe, guilloché behind content, or flag red or yellow as a status.
- The pre-commit and pre-push hooks pass. Run `pnpm install` in a fresh worktree first, or lefthook isn't found and the hooks silently don't run. Run `registry:build` and commit its output.

## Open questions for the maintainer

Ask these at the start, with a recommendation:

0. **The proposed new tokens** (`--bg-field`, `--bg-brand`, `--txt-on-brand`, `--brand-*`, `--key-1` to `--key-6`): approve them?
1. **Masthead and the Jata Negara:** keep it for official MOF sites (recommended while MOF services are official sites), or drop it from FTDS's defaults?
2. **New registry items** for the brand components in Phase 4: approve the list?
3. **Category mapping for MOF services:** which six or fewer categories, and which key colour each gets. The board's six are national examples.
4. **Fonts:** Google Fonts or self-hosted?

## Where things are

- **Branch:** `design/masterbrand`, in the worktree `~/.herdr/worktrees/ftds/design-masterbrand`. It holds the Ringgit `DESIGN.md`, `PRODUCT.md`, `CLAUDE.md` and `docs/brand/`.
  - The latest commits are local only. The remote branch is behind, and its pull request (#51) was closed on purpose.
  - Start the migration from this branch, or land it on `main` first, whichever the maintainer prefers.
- **Design session:** the notes, the screenshots of every board and the other two directions are in `~/.herdr/worktrees/ftds/.reka/masterbrand/`, outside git.
