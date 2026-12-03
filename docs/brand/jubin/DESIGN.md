---
name: FTDS Jubin
description: A parked direction for a national design system. The country as a tiled hall, where every service is a panel in one wall.
colors:
  kobalt: "#1E3A8A"
  kobalt-tekan: "#172E6E"
  kobalt-malam: "#102055"
  basuhan: "#DFE6F6"
  basuhan-garis: "#A9BCE6"
  putih-glasir: "#FBFAF5"
  glasir-tua: "#F4F1E7"
  simen: "#D3CCBC"
  simen-tua: "#B9B1A0"
  kunyit: "#D9A21B"
  hijau-laut: "#0F766E"
  dakwat: "#14204A"
  dakwat-kedua: "#45507A"
  merah-jalur: "#CC0001"
  berjaya: "#0B5E57"
  berjaya-latar: "#E1F0ED"
  menunggu: "#8A4A00"
  menunggu-latar: "#FBEFD6"
  ditolak: "#A3161F"
  ditolak-latar: "#FBE6E4"
  putih: "#FFFFFF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Figtree, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Figtree, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Figtree, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Bricolage Grotesque, Figtree, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "Figtree, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
  amount:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    fontFeature: "'tnum' 1, 'lnum' 1"
rounded:
  tag: "2px"
  control: "3px"
  container: "4px"
spacing:
  tile: "96px"
  half-tile: "48px"
  quarter-tile: "24px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
components:
  button-primary:
    backgroundColor: "{colors.kobalt}"
    textColor: "{colors.putih-glasir}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.kobalt-tekan}"
    textColor: "{colors.putih-glasir}"
  button-secondary:
    backgroundColor: "{colors.putih-glasir}"
    textColor: "{colors.kobalt}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  input:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.dakwat}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "44px"
  tag-berjaya:
    backgroundColor: "{colors.berjaya-latar}"
    textColor: "{colors.berjaya}"
    rounded: "{rounded.tag}"
    height: "26px"
  tag-menunggu:
    backgroundColor: "{colors.menunggu-latar}"
    textColor: "{colors.menunggu}"
    rounded: "{rounded.tag}"
    height: "26px"
  tag-ditolak:
    backgroundColor: "{colors.ditolak-latar}"
    textColor: "{colors.ditolak}"
    rounded: "{rounded.tag}"
    height: "26px"
  tag-maklumat:
    backgroundColor: "{colors.basuhan}"
    textColor: "{colors.kobalt}"
    rounded: "{rounded.tag}"
    height: "26px"
  header-public:
    backgroundColor: "{colors.kobalt}"
    textColor: "{colors.putih-glasir}"
    height: "72px"
  header-officer:
    backgroundColor: "{colors.kobalt}"
    textColor: "{colors.putih-glasir}"
    height: "48px"
---

<!-- PARKED DIRECTION, NOT IN USE. FTDS's live design system is the root DESIGN.md (Ringgit). This file records the Jubin direction for a possible national design system. Don't build FTDS components from it. The source board is docs/brand/jubin/stylescape.html. -->

# Design System: FTDS Jubin (national direction, parked)

## Overview

**Creative North Star: "The Tile Hall"**

The country as one tiled hall. Every layout snaps to whole tiles, and every government service is a panel set into the same continuous wall. Cobalt line-and-wash glaze sits on milk-white tile, with the grout seams showing. The borders between sections are friezes drawn from songket diamonds and pua kumbu stepped lozenges, so no one community's heritage stands for the whole.

The personality is **proud, clear and welcoming**. The wall is loudest on the national front door, where a patterned wall surrounds a framed search panel. It shrinks to a single frieze under the header in a transaction, and in officer tools it is gone, leaving only the half-tile grid and grout rules.

This direction was chosen as the candidate for a national system (whole-of-Malaysia services), alongside Ringgit for the Ministry of Finance. It is a stylescape plus this record, not an implemented system. Its dark theme is not designed yet.

**Key Characteristics:**

- A 96px tile module. Columns, panels and photos sit on whole, half or quarter tiles.
- One brand colour, Kobalt, on Putih Glasir. Kunyit appears only inside friezes, and the only flag red is one dot on the mark's stamen.
- Bricolage Grotesque for display and captions set in cartouche frames; Figtree for body text, UI and figures.
- The focus ring is a tile frame: Hijau Laut, 3px, with a 2px glaze gap like grout.
- Two densities: comfortable (16px, 44px controls) and compact (14px, 32px controls).

## Colors

### Primary

- **Kobalt** (#1E3A8A): brand, the primary action, links, info, and the header bar. 9.91:1 on Putih Glasir, and Putih Glasir on it reads the same.
- **Kobalt Tekan** (#172E6E): primary hover and pressed.
- **Kobalt Malam** (#102055): dark grounds and the footer. Glaze text on it reads 14.78:1.
- **Basuhan** (#DFE6F6): the selected row, the active option and motif wash. Kobalt on it reads 8.28:1, and Dakwat Kedua 6.26:1.

### Secondary

- **Hijau Laut** (#0F766E): the focus ring (5.24:1 on glaze) and the success tile. On Kobalt the ring turns Putih Glasir.
- **Kunyit** (#D9A21B): appears only inside songket and pua kumbu friezes. It has no status meaning and never carries text (2.20:1 on glaze).

### Neutral

- **Putih Glasir** (#FBFAF5) is the main surface and empty tiles; **Glasir Tua** (#F4F1E7) is recessed glaze.
- **Simen** (#D3CCBC) is the grout: row dividers and seams only (decorative, 1.53:1). **Simen Tua** (#B9B1A0) is option and pager edges.
- **Dakwat** (#14204A) is text (15.05:1 on glaze); **Dakwat Kedua** (#45507A) is secondary text (7.49:1).

### Status

Every status shows an icon and a label as well as the colour.

- Berjaya: #0B5E57 on #E1F0ED, 6.50:1.
- Menunggu: #8A4A00 on #FBEFD6, 6.02:1.
- Ditolak: #A3161F (brick red) on #FBE6E4, 6.52:1.
- Maklumat: Kobalt on Basuhan, 8.28:1.

### Named Rules

**The One Red Dot Rule.** Merah Jalur (#CC0001) appears once in the whole system, as the dot on the mark's stamen. Flag yellow is never used in UI, and Kobalt stands in for flag blue. Errors are brick red and warnings dark turmeric brown, always with an icon and a label.

**The Frieze-Only Rule.** Kunyit lives inside friezes and nowhere else.

## Typography

**Display Font:** Bricolage Grotesque (600 to 750; tracking -0.02 to -0.04em)
**Body Font:** Figtree (400 to 700, tabular figures for money)

### Hierarchy

- **Display** (72/1.0): the national front door only.
- **Headline** (44/1.05): page titles ("Semak bayaran anda").
- **Title** (30/1.1): section headings.
- **Subtitle** (22/1.2): panel headings and service tile names.
- **Body** (16/1.5): comfortable reading text.
- **Body Compact** (14/1.45): officer tools.
- **Label** (13/1.3, 600): field labels, tags and captions. 13px is the floor.

**The BM-First Rule.** Bahasa Melayu comes first. English sits beneath it, one step smaller, in Dakwat Kedua. Headings say what the user can do, not the department's name.

## Layout

Everything snaps to the 96px tile. The board composes on 15 tiles (1440px), and on a phone the tile becomes one eighth of the viewport width.

- **Front door:** a full patterned wall (a two-by-two repeat of the star tile and the bunga raya tile). The headline and search sit in a framed cartouche panel, and popular services are 2×2 tile panels set into the same grid.
- **Transaction:** a Kobalt header with one small songket frieze beneath it, then plain glaze. Nothing patterned sits near the money.
- **Operate:** columns on the half-tile (48px) module, Simen grout rules as row dividers, 32px controls and 14px text. No motif.

## Elevation & Depth

Glazed tile is flat. Depth comes from the seams and the cartouche frames: a cartouche is a double Kobalt inset rule with a glaze gap between. Photos and the mark tile carry a soft drop shadow (`0 10px 18px -12px rgba(20, 32, 74, 0.4)`), as if set in plaster. Floating layers (menus, dialogs) are not designed yet.

## Shapes

Square, like tile. Controls have 3px corners, containers and tiles 4px, and tags 2px. Motifs are geometric: an eight-point star whose quarter-round corners meet across tiles into full circles, a five-petal bunga raya medallion, songket diamonds with pucuk rebung (bamboo-shoot triangles), and pua kumbu stepped lozenges with hooks.

**The Whole Tile Rule.** A motif appears only as a whole tile or a whole frieze strip. It is never cropped and never behind text. There is one patterned wall per page, at most.

## Components

- **Mark:** the bunga raya as a tile medallion in Kobalt line and wash, with one red stamen dot. Its quarter-round corners complete into circles when tiles meet. It comes in three cuts: full (96px and up, with line, wash and petal veins), header (28 to 64px, with heavy line and solid corners) and icon (16 to 24px, white petals on a Kobalt tile, `docs/brand/jubin/mark.svg`). Clear space is a quarter tile all round. Never rotate the tile or recolour the petals.
- **Header:** citizens get a 72px Kobalt bar with the mark tile and wordmark, plus a 12px songket frieze beneath. Officers get a 48px bar with no frieze.
- **Buttons:** Kobalt fill with glaze text, a 1.5px border in the fill colour, 3px corners, 44px tall (32px compact). The secondary button is glaze with Kobalt text and a Kobalt border, and turns Basuhan on hover. Disabled is a Simen fill.
- **Inputs:** white, with a 1.5px Dakwat Kedua stroke, 3px corners and 44px height. On focus the stroke turns Kobalt and the Hijau Laut ring appears.
- **Payment options:** stacked 56px rows sharing 1.5px Simen Tua edges, like tiles in a column.
- **Tags:** 26px tall with 2px corners, a tint with a 1px inset edge from the same hue, an icon and a label.
- **Success:** a single 96px Hijau Laut tile with a white tick.
- **Data table:** half-tile columns and Simen grout rules. A selected row is Basuhan with a full Kobalt frame, never a side bar.
- **Photos:** always in a tile frame: a glaze edge, an inset Kobalt line and a cartouche caption. They stay in true colour, composed at tile ratios (1:1, 4:5, 7:3, 2:1).

## Do's and Don'ts

### Do:

- **Do** snap every layout to whole, half or quarter tiles.
- **Do** draw motifs from many communities (songket, pua kumbu, geometric star tiles), and photograph Sabah, Sarawak, the east coast, cities and kampung in every set.
- **Do** keep officer tools free of motifs, using the grid and grout rules only.

### Don't:

- **Don't** let it read as Penang heritage tourism. Keep the tiles geometric and the grid strict.
- **Don't** crop a motif, rotate the mark tile, or put a pattern behind text or near money.
- **Don't** use Kunyit outside friezes, or flag red and yellow anywhere but the stamen dot.
- **Don't** build FTDS (the MOF system) from this file; that is the root `DESIGN.md`.
