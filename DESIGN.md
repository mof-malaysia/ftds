---
name: FTDS
description: The Ministry of Finance's design system, made as exactly as the ringgit note in your hand.
colors:
  biru-nota: "#12355B"
  biru-dalam: "#0C2340"
  merah-nota: "#B3263A"
  emas: "#E9B949"
  hijau-nota: "#2E7D5B"
  ungu-nota: "#5A3D7A"
  nila-laut: "#146B7A"
  kertas: "#F4F1E8"
  kad: "#FBF9F3"
  kertas-tua: "#EBE6D8"
  putih: "#FFFFFF"
  pilihan: "#E6ECF3"
  garis: "#CFC8B5"
  tepi-kawalan: "#6B7180"
  dakwat: "#15171C"
  dakwat-kedua: "#4D5561"
  pautan: "#1B4F8A"
  pilihan-teks: "#F5DE9E"
  berjaya: "#1E5C42"
  berjaya-latar: "#E2EFE6"
  menunggu: "#7A4C00"
  menunggu-latar: "#F7EACB"
  ditolak: "#9A1C24"
  ditolak-latar: "#F7E1E0"
  maklumat: "#12355B"
  maklumat-latar: "#E1E8F1"
  malam-kanvas: "#0E1520"
  malam-kad: "#161F2C"
  malam-telaga: "#1E2938"
  malam-garis: "#2A3546"
  malam-tepi-kawalan: "#7A8598"
  malam-dakwat: "#ECE7DA"
  malam-dakwat-kedua: "#B5BDC9"
  malam-biru: "#8FB4E6"
  malam-biru-tekan: "#A9C6EC"
  malam-pilihan: "#172840"
  malam-berjaya: "#7ED1A4"
  malam-berjaya-latar: "#13291F"
  malam-menunggu: "#EDB95E"
  malam-menunggu-latar: "#2B2212"
  malam-ditolak: "#F29B9B"
  malam-ditolak-latar: "#2E1619"
typography:
  display:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "clamp(3.5rem, 7vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  subtitle:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-large:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  label-compact:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
  english:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "0.5em"
    fontWeight: 400
    lineHeight: 1.3
  wordmark:
    fontFamily: "Spectral SC, Spectral, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.2em"
  amount:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    fontFeature: "'tnum' 1, 'lnum' 1"
  amount-display:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "'tnum' 1, 'lnum' 1"
rounded:
  tag: "3px"
  control: "4px"
  container: "8px"
  plate: "10px"
  pill: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.biru-nota}"
    textColor: "{colors.kertas}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.biru-dalam}"
    textColor: "{colors.kertas}"
  button-primary-compact:
    backgroundColor: "{colors.biru-nota}"
    textColor: "{colors.kertas}"
    typography: "{typography.label-compact}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "32px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.biru-nota}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.maklumat-latar}"
    textColor: "{colors.biru-nota}"
  button-danger:
    backgroundColor: "{colors.ditolak}"
    textColor: "{colors.putih}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "44px"
  input:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.dakwat}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  input-compact:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.dakwat}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "32px"
  tag-berjaya:
    backgroundColor: "{colors.berjaya-latar}"
    textColor: "{colors.berjaya}"
    typography: "{typography.label-compact}"
    rounded: "{rounded.tag}"
    padding: "0 10px 0 8px"
    height: "28px"
  tag-menunggu:
    backgroundColor: "{colors.menunggu-latar}"
    textColor: "{colors.menunggu}"
    typography: "{typography.label-compact}"
    rounded: "{rounded.tag}"
    padding: "0 10px 0 8px"
    height: "28px"
  tag-ditolak:
    backgroundColor: "{colors.ditolak-latar}"
    textColor: "{colors.ditolak}"
    typography: "{typography.label-compact}"
    rounded: "{rounded.tag}"
    padding: "0 10px 0 8px"
    height: "28px"
  tag-maklumat:
    backgroundColor: "{colors.maklumat-latar}"
    textColor: "{colors.maklumat}"
    typography: "{typography.label-compact}"
    rounded: "{rounded.tag}"
    padding: "0 10px 0 8px"
    height: "28px"
  header-public:
    backgroundColor: "{colors.biru-dalam}"
    textColor: "{colors.kertas}"
    height: "72px"
  header-officer:
    backgroundColor: "{colors.biru-dalam}"
    textColor: "{colors.kertas}"
    height: "56px"
  card:
    backgroundColor: "{colors.kad}"
    textColor: "{colors.dakwat}"
    rounded: "{rounded.container}"
    padding: "24px"
  dialog:
    backgroundColor: "{colors.kad}"
    textColor: "{colors.dakwat}"
    rounded: "{rounded.container}"
    padding: "24px"
  table-header:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.dakwat-kedua}"
    typography: "{typography.label-compact}"
    height: "36px"
  table-row:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.dakwat}"
    typography: "{typography.body-compact}"
    height: "40px"
  table-row-selected:
    backgroundColor: "{colors.pilihan}"
    textColor: "{colors.dakwat}"
---

<!-- Adopted December 2026 from the Ringgit direction. The source board is docs/brand/ringgit/stylescape.html. The components and tokens in packages/ are being migrated to it: until a component is migrated, it still renders the previous look (Inter, FTDS Blue), and docs/guides/styling.md describes that previous look. Build new work to this file. CLAUDE.md's styling rules already follow it. The migration plan is docs/brand/ringgit/MIGRATION.md. -->

# Design System: FTDS

## Overview

**Creative North Star: "The Ringgit"**

The fourth-series ringgit note is the one object from the Ministry of Finance's world that every Malaysian already holds, trusts and reads without thinking. FTDS is built like it: a fine, exact surface where precision itself is the personality. Guilloché line-work, a bunga raya watermark and a colour for every denomination tell you this is the real thing. The line-work is drawn so finely that it never gets in the way of the figures.

The brand is loudest at the front door and quietest at the officer's desk. A public homepage gets the full note plate: a field of fine lines, one rosette and the watermark window behind the headline and search. A transaction such as a payment keeps one engraved hem, above the total only. An officer's case queue keeps only a hairline of microtext under the header bar. Everything else is paper, intaglio-dark ink and two typefaces: Spectral carries the formal voice and Source Sans 3 does the work.

The personality is **proud, clear and welcoming**: proud like a currency, clear like a printed figure, and welcoming because it speaks Bahasa Melayu first in plain words. The system rejects old government portals, tourism-brochure Malaysia, flashy fintech and the generic Tailwind starter. Ringgit is navy, gold and serif on purpose, so it also has to stay clear of the trap next to it, **heavy, ornate, distant banking**. The gold is a ring and the serif is set at 500. The ornament stays hairline-fine and is kept out of the work.

**Key Characteristics:**

- Note paper (Kertas), not screen white, is the ground; intaglio-dark ink is the text.
- One navy for the brand and the primary action; flag red and yellow appear only as shape (the mark's petals, category keys, the focus ring), never as status.
- Spectral serif for headings and the lowercase small-caps `ftds` wordmark; Source Sans 3 for every form, table and figure.
- Guilloché at three strengths, set by mode: full at the front door, one hem in a transaction, microtext in operate screens.
- Service categories are colour-keyed like note denominations, as small keys and never as text or status.
- Two densities from the same tokens: comfortable for citizens, compact for officers.
- Bahasa Melayu first; English sits beneath or beside it in Spectral italic, one step smaller, in the secondary ink.

**Density.** Every component ships in two densities, switched by `data-density="comfortable" | "compact"` on any element (comfortable is the default on `:root`); component `size` props stay relative to it. _Comfortable_ (citizen-facing, the default): 16px body text, 44px control height (52 to 56px for the one primary action at the end of a flow and the homepage search), 16 to 24px gaps. _Compact_ (officer tools): 14px body text, 32px control height, 8 to 12px gaps, 13px labels. Density changes size and spacing only; colour, radius and behaviour stay identical.

**Motion.** State changes only: hover, press, open, close, expand. 150 to 200ms with an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`). The one authored moment is the success seal settling in when a payment completes. Guilloché never animates. Everything respects `prefers-reduced-motion`.

## Colors

A banknote palette: navy, intaglio ink and paper do the work. The denomination colours mark categories, and status has its own darker inks so it can never be mistaken for the flag.

### Primary

- **Biru Nota** (#12355B): the brand colour. Used for the primary button, the selected radio and checkbox, the guilloché line-work, the info status, and the Identiti & Dokumen category key. Kertas on it reads 11.03:1.
- **Biru Dalam** (#0C2340): the header bar, title plates, the footer, and primary hover. Kertas on it reads 13.98:1 and Emas 8.65:1.
- **Pautan** (#1B4F8A): links, underlined at a 0.22em offset with a 1px line that thickens to 2px on hover. 7.34:1 on Kertas.

### Secondary

- **Emas** (#E9B949): the focus ring, the header's guilloché hem, the current-page underline in the header, and the Pendidikan key. It is never a fill behind text and never a warning. Dakwat on it reads 9.82:1.
- **Merah Nota** (#B3263A): the mark's petals and the Lesen & Permit key, and nothing else. White on it reads 6.45:1, but no text ever sits on it.

### Tertiary: category keys

These colours are like note denominations, one per service category. Each appears as a 10 to 12px key square, a 44×28px denomination chip, or a one-colour photo duotone, and never as body text or a status.

- **Biru Nota** (#12355B): Identiti & Dokumen.
- **Merah Nota** (#B3263A): Lesen & Permit.
- **Ungu Nota** (#5A3D7A): Cukai & Hasil. Kertas on it reads 7.80:1.
- **Hijau Nota** (#2E7D5B): Pertanian & Perikanan; also the success seal. White on it reads 5.00:1. On Kertas it is a key only (4.43:1), never text.
- **Emas** (#E9B949): Pendidikan & Biasiswa.
- **Nila Laut** (#146B7A): Kesihatan & Kebajikan. Kertas on it reads 5.45:1.

The board maps six national service categories. An MOF service sets its own six or fewer categories against these same six colours, and keeps one category to one colour in every service.

### Neutral

- **Kertas** (#F4F1E8): the page ground, warm note paper.
- **Kad** (#FBF9F3): cards, bills, receipts, notices, and the officer sidebar. Dakwat on it reads 17.03:1.
- **Kertas Tua** (#EBE6D8): the scrollbar track, disabled fills, and recessed bands.
- **Putih** (#FFFFFF): input fields, payment options, and the officer queue's table surface, where it gives data the cleanest ground.
- **Pilihan** (#E6ECF3): the selected row and the active sidebar item. Dakwat on it reads 15.08:1, and Dakwat Kedua 6.33:1.
- **Garis** (#CFC8B5): dividers, card edges, and list rules.
- **Tepi Kawalan** (#6B7180): the stroke on inputs, selects, checkboxes and radios. It reads 4.33:1 on Kertas, above the 3:1 needed for non-text.
- **Dakwat** (#15171C): text, headings and table header rules. 15.88:1 on Kertas.
- **Dakwat Kedua** (#4D5561): supporting text, English lines, hints and table headers. 6.67:1 on Kertas and 6.04:1 on Kertas Tua.
- **Pilihan Teks** (#F5DE9E): the background of selected text.

### Status

Each status pairs a dark ink with its pale tint, and always shows an icon and a word as well as the colour.

- **Berjaya** (#1E5C42 on #E2EFE6, 6.65:1): success or approved. It is darker than Hijau Nota and always carries a tick.
- **Menunggu** (#7A4C00 on #F7EACB, 6.15:1): pending or a warning. This is turmeric brown, never Emas, and carries a clock or triangle icon.
- **Ditolak** (#9A1C24 on #F7E1E0, 6.55:1): an error, a rejection, or a destructive action. This is Merah Saga, deeper than Merah Nota, and carries a cross. As a button fill it takes white text (8.19:1).
- **Maklumat** (#12355B on #E1E8F1, 10.09:1): information, or "needs your input".

### Dark theme

Dark mode is the intaglio plate at night, for officers in long sessions. It uses its own ramp, not the light theme inverted.

- **Surfaces:** Malam Kanvas (#0E1520) for the canvas, Malam Kad (#161F2C) for raised content, Malam Telaga (#1E2938) for grouped areas and hover, Malam Garis (#2A3546) for dividers, and Malam Pilihan (#172840) for selection.
- **Text:** Malam Dakwat (#ECE7DA) is paper-toned, not pure white, and reads 13.43:1 on Malam Kad. Malam Dakwat Kedua (#B5BDC9) reads 8.75:1 on Malam Kad and 7.84:1 on selection.
- **Action:** Malam Biru (#8FB4E6) is used for links and for the primary button fill with Biru Dalam text (7.40:1). Malam Biru Tekan (#A9C6EC) is its hover.
- **Focus** stays Emas (9.08:1 on Malam Kad). On a dark ground the ring's inner edge is Malam Kanvas rather than Dakwat.
- **Status:** Malam Berjaya (#7ED1A4 on #13291F, 8.46:1), Malam Menunggu (#EDB95E on #2B2212, 8.73:1) and Malam Ditolak (#F29B9B on #2E1619, 7.98:1). Info uses Malam Biru on Malam Pilihan (8.47:1).
- **Control stroke:** Malam Tepi Kawalan (#7A8598), at 4.45:1 on Malam Kad.
- **Guilloché** and the category keys keep their light-theme hues. The header hem stays Emas.

### Named Rules

**The Flag Is Not a Status Rule.** Merah Nota and Emas appear only as shape: petals, keys, the focus ring and the hem. An error is Ditolak, a warning is Menunggu, and both always come with an icon and a word. If a red or yellow on screen could be read as either the flag or an alert, it is wrong.

**The Denomination Rule.** Each category has one key colour, and the key only marks. It never carries body text, never fills a button, and never means a status. Category keys never recolour the mark's petals.

**The Paper Rule.** The page is Kertas, not white. Pure white is reserved for things you type into or pick from (inputs, payment options) and for the officer table surface.

## Typography

**Display Font:** Spectral (with Georgia, serif)
**Body Font:** Source Sans 3 (with system-ui, sans-serif)
**Wordmark:** Spectral SC, lowercase, tracked +0.2em

**Character:** Spectral is a screen serif with engraver's habits, formal without being stiff. It sets every heading and the `ftds` lettering like the words printed on a note. Source Sans 3 is plain and sturdy, and does everything that is read, filled in or counted. Both are under the SIL Open Font License, served from Google Fonts or self-hosted.

### Hierarchy

- **Display** (Spectral 500, 56 to 96px, 0.95, -0.03em): the homepage headline, and only one per page.
- **Headline** (Spectral 500, 48px, 1.05, -0.02em): page titles on service screens. On a phone it drops to 32px ("Semak bayaran anda").
- **Title** (Spectral 500, 32px, 1.15): section headings ("Perkhidmatan popular").
- **Subtitle** (Spectral 500, 22px, 1.25): card, notice and panel headings. In compact screens the page title is Spectral 500 at 26px.
- **Body Large** (Source Sans 3 400, 18px, 1.5): lead paragraphs and confirmation messages.
- **Body** (Source Sans 3 400, 16px, 1.5): all comfortable reading text. Prose is capped at 62 to 70ch.
- **Body Compact** (Source Sans 3 400, 14px, 1.43): officer tables and forms.
- **Label** (Source Sans 3 600, 16px): buttons, form labels and nav items. In compact density it is 14px.
- **Label Compact** (Source Sans 3 600, 13px): table headers, tags and captions. 13px is the floor.
- **English line** (Spectral italic 400, about half the size of the Malay heading it follows, in Dakwat Kedua): the English beneath a Bahasa Melayu heading. In body copy, English is Source Sans 3 in Dakwat Kedua, one step smaller.
- **Amount** (Source Sans 3 600, tabular lining figures): every amount in a table, bill or receipt, right-aligned.
- **Amount Display** (Spectral 500, 64px, tabular lining figures): the one headline amount on a confirmation. "RM" is a raised small cap at 0.42em. The sen are in Dakwat Kedua and the ringgit in full Dakwat.

### Named Rules

**The Two Voices Rule.** Spectral speaks: headings, the wordmark, display amounts and English heading lines. Source Sans 3 works: everything you read through, fill in or compare. Spectral never sets a form label, a table cell or a button.

**The Tabular Money Rule.** Every amount uses tabular lining figures (`font-variant-numeric: tabular-nums lining-nums`) and right-aligns in columns, so ringgit and sen line up down to the sen.

**The Floor Rule.** Nothing is below 13px, and 13px is only for compact labels and tags. Citizen-facing reading text starts at 16px.

## Layout

A 12-column grid with a 1360px maximum content width, 24 to 32px gutters and 40px page margins on desktop. On a phone, margins are 20px.

- **Front door (homepage):** a note-proportioned hero plate (about 2.4:1, 8px radius, a Garis edge) sits 28px below the header. It holds the headline, the English line and the service search. Guilloché fades in from the right third, and the watermark window (a 230×300 oval with the bunga raya) sits at the right. Below the hero is a three-column body: categories with denomination chips (340px), popular services as a two-column linked list, and a notice (380px).
- **Transaction (payment, forms):** a single column at most 640px wide on desktop, full width on a phone. The bill is one Kad block with its line items in a table. One guilloché hem sits above the total row. The primary action sits at the bottom of the flow.
- **Operate (officer tools):** the `DeskShell` frame, all compact: a 56px Biru Dalam header with a microtext line beneath, a 220px Kad sidebar with saved views and counts, then the content on Putih. The filter bar sits above the table. A selection bar in Pilihan appears when rows are picked.
- **Spacing rhythm:** 4px base with steps of 4, 8, 12, 16, 24, 32, 48 and 64. Sections on public pages are separated by 56 to 64px, and groups inside them by 16 to 24px. There is more space above a heading than below it.

## Elevation & Depth

Flat, like print. Depth comes from paper tones (Kertas, Kad, Putih) and fine rules, not shadows. Shadows exist only for layers that float above the page and must be dismissed: menus, popovers, select lists, toasts and dialogs. They are tinted with Biru Dalam rather than grey.

### Shadow Vocabulary

- **Float** (`box-shadow: 0 1px 2px rgba(12, 35, 64, 0.08), 0 8px 24px rgba(12, 35, 64, 0.12)`): menus, popovers, select lists, tooltips and toasts.
- **Lift** (`box-shadow: 0 24px 48px -12px rgba(12, 35, 64, 0.35)`): dialogs and sheets, over a scrim of Biru Dalam at 50%.

In the dark theme, floating layers use Malam Kad with a 1px Malam Garis edge instead of a heavier shadow.

### Layers

Anything that sits above the page uses a named layer, never a raw number. Each layer is a Tailwind `z-*` utility backed by a `--z-index-*` variable, lowest to highest:

| Utility      | Default | Used by                                                            |
| ------------ | ------- | ------------------------------------------------------------------ |
| `z-sticky`   | 100     | Sticky headers (navbar) and panels attached to them                |
| `z-banner`   | 200     | Page-level banners (cookie banner)                                 |
| `z-overlay`  | 900     | Scrims behind dialogs, drawers and sheets                          |
| `z-modal`    | 1000    | Dialogs, drawers, sheets                                           |
| `z-popup`    | 1100    | Select lists, menus, popovers, tooltips, comboboxes, preview cards |
| `z-toast`    | 1200    | Toasts                                                             |
| `z-skiplink` | 1300    | The skip link, when focused                                        |

Popups sit above modals, so a select inside a dialog always opens on top of it. Toasts sit above both. To fit FTDS alongside another library, move a whole layer by redefining its variable, e.g. `:root { --z-index-popup: 1500; }`.

### Named Rules

**The Print Rule.** If it doesn't float and close, it doesn't cast a shadow. Buttons, inputs, cards, bills and rows are flat ink on paper.

## Shapes

The shapes are crisp and slightly softened, like a trimmed note. Controls have 4px corners, tags 3px, and cards, bills, notices and dialogs 8px. The homepage plate and the title plates have 8 to 10px. The only true circles are the mark (a coin face), radio buttons, the success seal, and the homepage's popular-search chips (pills, 36px).

- **Borders are allowed and fine.** Cards, bills and receipts take a 1px Garis edge. Inputs take a 2px Tepi Kawalan stroke in comfortable density and 1px in compact. Buttons take a 2px border in their own fill colour, so the secondary button is the same shape, outlined. Tags take a 1px border tinted from their own hue. A 1px line is the system's material, like the rules on a printed form.
- **Guilloché** is drawn as SVG at 0.6px hairlines (`vector-effect: non-scaling-stroke`) in Biru Nota or Emas. It is never a gradient, never a raster texture, and never behind body copy or data.
- **The watermark window** is an oval with a softly feathered edge (a radial mask), holding a pale engraved bunga raya. It appears only on the front door and title plates.
- **Microtext** is a 4.6px uppercase line of repeated text between two 0.5px rules. It is decoration only, so mark it `aria-hidden="true"` with `user-select: none`.

## Components

Component names are the ones in this repo's registry (`Button`, `Input`, `Tag`, `Callout`, `Dialog`, `DataTable`, `DeskShell`).

### Mark and header lockup

- **The mark** is a bunga raya on a coin face: five Merah Nota petals cut in contour lines, a guilloché ring in Biru Nota (Emas on dark), and an Emas core, on a Kertas face. It draws on the four Jalur Gemilang colours without copying the flag. At 96px and above it is engraved. Below 48px the engraving drops away and the solid mark takes over (`docs/brand/ringgit/mark.svg`, which is also the favicon).
- **Lockup:** a 36px mark, 12px gap, then `ftds` in Spectral SC 600 at 26px, tracked +0.2em, lowercase. An optional service name follows after a 1px rule in Source Sans 3 at 13px.
- **Never:** set the mark inside a shield, crest or supporters (FTDS is not the Jata Negara and must never read as one), recolour the petals by category, add a gradient, or redraw the engraving at small sizes.

### Header

- **Public header:** a 72px Biru Dalam bar with the lockup, nav items in Source Sans 3 600 at 16px in Kertas, the BM / EN switch, and a "Log masuk" button with a 1px Kertas edge. Beneath it runs a **12px Emas guilloché hem**, the brand's recognisable mark on every citizen service. Hovered nav items take an Emas underline, and the current item a 3px Emas bar along its bottom edge.
- **Officer header:** a 56px bar with a 28px mark and a 20px wordmark plus the desk name. The hem is replaced by a single microtext line, and the controls are compact (32px).
- **Phone:** the bar collapses to the lockup and the BM / EN switch, with the microtext line beneath.

### Buttons

Firm and engraved: a solid note-blue primary, the same shape outlined for the secondary.

- **Shape:** 4px corners, with a 2px border in the fill colour.
- **Primary:** Biru Nota with Kertas text in Label type. It is 44px tall with 22px padding in comfortable density and 32px with 14px in compact. The final action of a flow is 52px and repeats the amount or the verb ("Bayar RM 1,551.00").
- **Hover:** the fill deepens to Biru Dalam. **Focus:** the Emas ring (see Inputs). **Disabled:** Kertas Tua fill with Dakwat Kedua text.
- **Secondary:** transparent with a 2px Biru Nota border and Biru Nota text. Hover fills it with Maklumat Latar.
- **Danger:** Ditolak fill with white text, used only for the final confirmation of a destructive action.
- **Ghost:** Dakwat Kedua text with no border. Hover shows a Kertas Tua fill. For toolbars and icon buttons.

### Inputs / Fields

- **Style:** a white field with a 2px Tepi Kawalan stroke (1px in compact) and 4px corners, 44px tall (32px compact). Text is 17px in comfortable density. The label sits above in Label type, and the hint sits between the label and the field in 14px Dakwat Kedua. Placeholders are #5E6573 and only ever show an example ("Contoh: BIL-2026-000000").
- **Focus (the gold ring):** the stroke turns Dakwat and a 3px Emas outline appears outside it. On buttons and links, the ring is a 2px Dakwat edge with a 3px Emas outline 2px outside it, like the rim of a coin. It is visible on paper (Dakwat 15.88:1) and on Biru Dalam (Emas 8.65:1). Never remove it.
- **Error:** the stroke turns Ditolak, and a message below in Ditolak with a cross icon says what to do.
- **Search (homepage):** 56px, with a Dakwat stroke and 19px text. It joins its 56px primary button with no gap between them, and popular searches sit beneath as pill chips.
- **Payment options:** 56px white rows with a 1px Tepi Kawalan border and 6px corners. The selected option takes a 2px Biru Nota border and a Maklumat Latar fill.
- **Checkbox and radio:** a 2px Tepi Kawalan stroke. When checked, it fills or dots in Biru Nota.

### Tags (status)

- **Style:** a 28px rectangle (24px in compact) with 3px corners and a 1px border tinted from its own hue. Text is Label Compact, with a 15px icon before the word. Berjaya has a tick, Menunggu a clock, Ditolak a cross, and Maklumat an info icon.
- **The icon and word always appear;** colour alone never signals a status.

### Cards, bills and notices

- **Cards and bills:** Kad with a 1px Garis edge and 8px corners, padded 24px (16 to 18px on a phone). Cards are never nested.
- **Bill / receipt:** a definition list (payee, bill reference in tabular figures) above a line-item table. Each item shows its Malay name with the English in Dakwat Kedua beneath, and its amount right-aligned. One **10px Biru Nota guilloché hem** sits above the total row, and the total is set in Source Sans 3 700 at 19px.
- **Notice:** a Kad block with an 8px Biru Nota guilloché hem along the top edge, a Subtitle heading, the date in Dakwat Kedua, and a "Baca notis penuh" link.

### Success seal (signature component)

Payment confirmation is a 132px rosette seal in Hijau Nota guilloché around a 64px Hijau Nota disc with a white tick. Under it come the heading "Bayaran berjaya" in Spectral, the English line, and the receipt in a Kad block. It reads as stamped and official, not celebratory: no confetti and no animation beyond the seal settling in.

### Navigation

- **Header nav:** as above. **Sidebar (officer):** 32px rows in Source Sans 3 at 14px, with group labels in Label Compact Dakwat Kedua and counts right-aligned in tabular figures. The current view takes a Pilihan fill and 600 weight, with no side stripe.
- **Tabs:** text tabs with a 3px Biru Nota bar along the bottom edge of the current tab.
- **Category list (front door):** rows with a 44×28px denomination chip (the category colour with a faint rosette), the category name, and its service count, separated by Garis rules.

### Data table (officer queue, signature component)

The officer's all-day screen, where the brand goes quiet.

- **Surface:** Putih, with no outer box. Header cells are Label Compact in Dakwat Kedua above a 1px **Dakwat** rule, as on a printed ledger.
- **Rows:** 40px in compact density, with a 1px #E6E1D3 divider. Hover tints the row Kertas, and selection fills it with Pilihan. A selected row is never marked with a side bar.
- **Columns:** the case ID in tabular figures as a link, the applicant, the service with its 10px category key, the date submitted, the status tag (24px), and the amount in RM, right-aligned and tabular. A page total sits in the footer.
- **No guilloché, no plates, no watermark.** The only brand marks are the header bar, its microtext line and the category keys.

### Dialogs

- **Style:** Kad with 8px corners and 24px padding, using the Lift shadow over a Biru Dalam scrim. There are no dividers; spacing separates the parts.
- **High-stakes confirmations:** the title states the consequence in plain Bahasa Melayu, the primary button repeats the verb, and the safe option is the secondary button.

## Do's and Don'ts

### Do:

- **Do** set the page on Kertas (#F4F1E8), with text in Dakwat (#15171C) or Dakwat Kedua (#4D5561).
- **Do** keep guilloché to its three strengths: full on the front door (a line field plus one rosette), one hem above the total in a transaction, and microtext only in operate screens.
- **Do** use the Emas focus ring with its Dakwat edge on every focusable element, in both themes.
- **Do** write Bahasa Melayu first. Set English beneath in Dakwat Kedua, one step smaller (Spectral italic under headings).
- **Do** key each service category to one denomination colour with a small square or chip, and keep the mapping the same across services.
- **Do** set every amount in tabular lining figures, right-aligned. Repeat the amount on the final payment button.
- **Do** show status with a tinted tag, an icon and a word.
- **Do** ship every component in both densities: comfortable (16px text, 44px controls) for citizens and compact (14px text, 32px controls) for officers.
- **Do** photograph real Malaysians at their own work, waist-up at eye level, in true colour inside a fine engraved frame. Print places in a single category colour with a line screen. Sabah and Sarawak appear as often as the Peninsula. Credit every photo.

### Don't:

- **Don't** use Merah Nota for errors or Emas for warnings; the flag colours are never a status.
- **Don't** put guilloché, a rosette or a watermark behind body text, a form or a data table, and never draw it as a gradient or raster.
- **Don't** look like **heavy, ornate, distant banking**: no gold fills or gold text, no bold serif headings (Spectral stays at 500), no marble, crests, embossing or drop-shadowed seals.
- **Don't** set the mark in a shield or crest, recolour its petals, or use the Jata Negara anywhere.
- **Don't** look like an **old government portal**: no banners stacked on every screen, no tiny text, no gradients.
- **Don't** look like **flashy fintech**: no neon, no dark gradient heroes, no glassmorphism.
- **Don't** look like a **generic Tailwind starter**: no grey 1px box around everything, no boxes inside boxes, no equal weight on every element.
- **Don't** look like **tourism-brochure Malaysia**: no skylines, batik clip-art or posed counter shots.
- **Don't** use Spectral for labels, cells or buttons, and don't add a third typeface.
- **Don't** use a coloured side stripe on callouts, list items, rows or the current nav item; use a tint, an icon or a full border.
- **Don't** go below 13px, and keep 13px for compact labels and tags.
- **Audit test:** cover the header. If an officer screen still looks like a banknote, there is too much guilloché; if a citizen homepage doesn't, there is too little.
