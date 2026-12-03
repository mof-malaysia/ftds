# Product

## Register

product

## Users

Two groups use services built with FTDS (FiscalTech Design System), the Ministry of Finance (MOF) design system. FTDS began as a fork of MYDS, the Malaysia Government Design System.

- **Citizens and businesses** dealing with MOF: checking obligations, applying, paying, tracking a submission. Many are older or not confident online. Money and government deadlines make these tasks stressful, so they arrive anxious and want certainty that they did it right.
- **MOF officers** who work in the same system all day: reviewing tables, processing forms, reading dashboards. Their problem is fatigue, not unfamiliarity. Long sessions in dense screens make eye strain and visual noise real costs.

The primary surfaces are service and task screens: forms, tables, dashboards, portals. Public agency pages exist but are secondary.

Public agency and marketing sites can also use FTDS for Astro: native Astro components for static sites, covering a selective subset of core plus the marketing tier. It sits beside the React library, which stays primary and keeps its own marketing tier; it is not a replacement. See [docs/rfc/astro.md](./docs/rfc/astro.md).

## Product Purpose

FTDS is a component library, shipped as a shadcn registry, that MOF teams use to build their services. It exists so every MOF service feels like one trustworthy institution, and so teams spend their effort on the service, not on styling.

Success looks like: a citizen finishes a payment or application and feels sure it went through; an officer ends a day in a data table without feeling worn out; a team can build a new service that looks right without a designer.

## Brand Personality

**Proud, clear, welcoming.** Under it, the service still behaves **calm, capable and humane**.

- **Proud:** FTDS is made as exactly as the ringgit note, the one object from the Ministry of Finance's world that every Malaysian holds. A recognisable mark, header and line-work tell people this is the real, official service.
- **Clear:** quiet surfaces, colour used only when it means something, and figures you can trust. The brand is loudest at the front door and quietest at the officer's desk. The interface lowers the stakes of a stressful task.
- **Welcoming:** plain language in Bahasa Melayu first, with English beside it; readable sizes; reassurance at the moments that matter (submitting, paying, deleting). Never cold or bureaucratic.
- **Capable** underneath it all: alignment, spacing and states are exact, so the system feels like a competent institution handling your money.

The visual direction is **Ringgit** (see `DESIGN.md` and `docs/brand/`). A second direction, **Jubin**, is kept in `docs/brand/jubin/` for a possible national design system; it is not in use.

## Anti-references

- **Generic Tailwind starter.** Every element boxed in a 1px grey border, boxes inside boxes, the same weight on everything, Tailwind blue and Inter.
- **Old government portals.** Dense banners, crests and logos everywhere, gradients, tiny text, 2010-era layouts.
- **Flashy fintech.** Neon accents, dark gradient heroes, glassmorphism, crypto-app energy.
- **Heavy, ornate, distant banking.** Gold fills and gold text, bold serif headings, marble, crests, embossing, formal distance. FTDS uses navy, a gold ring and a light serif, so it has to stay on the precise, welcoming side of that line.
- **Tourism-brochure Malaysia.** Skylines, batik clip-art, posed smiles at a counter.

## Design Principles

1. **Quiet by default, loud on purpose.** Most of the screen is calm neutrals. Colour, weight and motion are reserved for the primary action, the current state, and things the user must notice (errors, amounts, deadlines).
2. **Separate with space and surface, not lines.** Group with spacing and tonal backgrounds first. A border has to earn its place.
3. **Two densities, one language.** Comfortable density for citizen-facing services, compact density for officer tools. Same tokens, same components, same feel; only spacing and type size shift.
4. **Certainty at high-stakes moments.** Payments, submissions and destructive actions get clear confirmation, visible status, and plain reassurance. The user should never wonder whether something worked.
5. **Readable before refined.** When polish and legibility conflict, legibility wins: body text never drops below what an older citizen can read comfortably, and secondary text stays dark enough to read without effort.

## Accessibility & Inclusion

- **WCAG 2.2 AA minimum** across all components. Check each story in the Storybook a11y panel (axe). The Astro components also run automated axe and keyboard tests on every push (`apps/storybook-astro/tests`); the React components don't have them yet.
- **Older citizens:** comfortable density uses 16px body text, generous touch targets (at least 44px for primary controls), high-contrast secondary text (no light-grey hint text), and plain-language copy.
- **Officers in long sessions:** compact density stays readable at 14px, avoids low-contrast text and visual noise, and keeps dark mode a first-class theme for eye comfort.
- **Bilingual BM/EN:** Malay strings run longer than English; components must hold both without truncating key information.
- Respect `prefers-reduced-motion`; never rely on colour alone to convey status.
