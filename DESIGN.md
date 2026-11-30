# RYOSUKE KONDO — Portfolio Design Reference

> An editorial portfolio for RYOSUKE KONDO, presenting reporting and photographs of war and everyday life. A dark forest canvas, ivory serif headlines, and muted gold accents support the stories and images.

**Theme:** dark

This reference describes the portfolio's visual direction. Color values follow `src/styles/global.css`. The typography, type scale, spacing, shapes, and layout measurements below are retained as design specifications; they do not imply that every component is already implemented.

Reports and Field Notes are the main content. Current reporting covers Ukraine, with Lviv, Kyiv, and Kharkiv as regional filters. Organize locations by country and then region so future reporting can include other countries. Keep article reading within the portfolio. Use generous whitespace, fine divider rules, and restrained controls to support reading and viewing photographs.

## Tokens — Colors

| Name | Value | Token | Role |

|------|-------|-------|------|

| Forest Dark | `#101311` | `--bg` | Page canvas, all section backgrounds — the dark green-tinted ground used by the current site |

| Ivory Ink | `#e6e8df` | `--ink` | Primary text, filled buttons, all iconography, form labels. The dominant non-canvas color — drives every typographic and interactive element |

| Forest Dark Reverse | `#101311` | `--reverse-ink` | Text color inside filled ivory buttons, reverse-fill surfaces, and form input contrast. Used sparingly as the counter-tone to Ivory Ink |

| Sage Gray | `#a5ada3` | `--muted` | Muted helper text, secondary metadata, subdued form placeholder tones. The muted neutral that softens Ivory Ink for non-primary copy |

| Forest Line | `#3b433b` | `--line` | Section dividers, borders, and hairline rules |

| Muted Gold | `#c9ad74` | `--accent` | Gold accent for outlined action borders, linked labels, and lightweight interactive emphasis. |

## Tokens — Typography

### Copernicus — Copernicus carries the entire voice — it is a high-contrast transitional serif whose terminals and sharp serifs make 70–90px display sizes feel literary rather than decorative. The signature move is its aggressive negative tracking: -0.092em at 90px tightens the headline into a near-solid mass of type, which against the dark forest ground reads as a printed editorial pull-quote, not a SaaS H1. Body sizes (15–18px) sit at near-normal tracking, so the tension between tight display and loose running text mirrors a magazine spread. · `--font-copernicus`

- **Substitute:** Playfair Display (display), Lora (body), or any high-contrast transitional serif — Source Serif Pro as a free fallback

- **Weights:** 400, 700

- **Sizes:** 11, 14, 15, 16, 18, 25, 30, 40, 48, 60, 70, 80, 90

- **Line height:** 0.84, 1.00, 1.04, 1.05, 1.08, 1.10, 1.15, 1.17, 1.20, 1.21, 1.27, 1.28, 1.30

- **Letter spacing:** -0.092em at 90px display, scaling to -0.047em at 30px, -0.010em at 16px body, 0em at 14px and below

- **OpenType features:** `"liga" on, "kern" on`

- **Role:** Copernicus carries the entire voice — it is a high-contrast transitional serif whose terminals and sharp serifs make 70–90px display sizes feel literary rather than decorative. The signature move is its aggressive negative tracking: -0.092em at 90px tightens the headline into a near-solid mass of type, which against the dark forest ground reads as a printed editorial pull-quote, not a SaaS H1. Body sizes (15–18px) sit at near-normal tracking, so the tension between tight display and loose running text mirrors a magazine spread.

### Helvetica — A vestigial system-font presence — appears only in minor utility spots (small labels, icons-in-text). Not a typographic voice; effectively a fallback safety net. · `--font-helvetica`

- **Substitute:** system-ui, -apple-system, Helvetica, Arial, sans-serif

- **Weights:** 400

- **Sizes:** 15

- **Line height:** 1.50

- **Letter spacing:** 0.0070em

- **Role:** A vestigial system-font presence — appears only in minor utility spots (small labels, icons-in-text). Not a typographic voice; effectively a fallback safety net.

### Type Scale

| Role | Family | Weight | Size | Line Height | Letter Spacing | Token |

|------|--------|--------|------|-------------|----------------|-------|

| nano | — | — | 11px | 1.3 | 0px | `--text-nano` |

| caption | — | — | 14px | 1.3 | 0px | `--text-caption` |

| body | — | — | 16px | 1.27 | -0.16px | `--text-body` |

| body-lg | — | — | 18px | 1.21 | -0.216px | `--text-body-lg` |

| subheading | — | — | 25px | 1.15 | -0.875px | `--text-subheading` |

| heading | — | — | 40px | 1.08 | -2px | `--text-heading` |

| heading-lg | — | — | 48px | 1.05 | -2.69px | `--text-heading-lg` |

| heading-xl | — | — | 60px | 1.04 | -3.78px | `--text-heading-xl` |

| display | — | — | 70px | 1 | -4.83px | `--text-display` |

| display-lg | — | — | 90px | 0.84 | -8.28px | `--text-display-lg` |

## Tokens — Spacing & Shapes

**Base unit:** 4px

**Density:** comfortable

### Spacing Scale

| Name | Value | Token |

|------|-------|-------|

| 4 | 4px | `--spacing-4` |

| 8 | 8px | `--spacing-8` |

| 12 | 12px | `--spacing-12` |

| 16 | 16px | `--spacing-16` |

| 20 | 20px | `--spacing-20` |

| 24 | 24px | `--spacing-24` |

| 32 | 32px | `--spacing-32` |

| 36 | 36px | `--spacing-36` |

| 40 | 40px | `--spacing-40` |

| 60 | 60px | `--spacing-60` |

| 80 | 80px | `--spacing-80` |

| 100 | 100px | `--spacing-100` |

| 120 | 120px | `--spacing-120` |

| 140 | 140px | `--spacing-140` |

| 188 | 188px | `--spacing-188` |

| 220 | 220px | `--spacing-220` |

### Border Radius

| Element | Value |

|---------|-------|

| tags | 0px |

| inputs | 0px |

| buttons | 0px |

| largeSurface | 40px |

### Layout

- **Page max-width:** 1200px

- **Section gap:** 80-120px

- **Card padding:** 30px

- **Element gap:** 15px

## Components

### Filled Ivory CTA Button

**Role:** Primary action surface — for portfolio actions such as 'View All Reports' and 'Profile & Contact'

Solid #e6e8df background, #101311 text, Copernicus 15px italic 400, 10–12px vertical padding and ~20px horizontal padding, 0px border-radius (square corners — the sharp edges are intentional, echoing the serif terminals). No shadow, no border, no hover lift; on hover the background remains ivory with subtle opacity shift. The italic treatment on the label gives it a handwritten-editorial weight.

### Ghost Tab Selector

**Role:** Active/inactive region filter — for Reports and Field Notes, grouped by country

No background, no border, no box. Active tab is Copernicus ~40px italic in #c9ad74; inactive tab is the same size and weight in #e6e8df. A single hairline divider rule above separates the tab row from the content list. The gold italic signals selection through color and slant alone — no underline, no pill, no fill.

### Inline Link

**Role:** In-prose hyperlinks — for related reports, the vision page, and profile or contact information

Underlined in #c9ad74, sitting inline with the surrounding body copy at 15–18px Copernicus 400. Color is the only differentiator from body text — no bold, no weight change, no background highlight. Muted Gold is reserved for this role; body copy is never gold.

### Bottom-Border Text Input

**Role:** Form fields — name, email, and message, if a contact form is introduced

No background, no surrounding box. A single 1px #3b433b bottom border defines the field. Label sits above the input in Copernicus 14–15px 400 #e6e8df with an asterisk for required fields. Placeholder text in #a5ada3 at the same size. Focus state deepens the bottom border to ~2px or shifts it to #c9ad74 — no outline glow, no floating label animation.

### Radio Option Row

**Role:** Single-select inquiry options, if a contact form needs them

Custom circular radio: 18px outer ring, 1px #3b433b border, #c9ad74 fill on the inner dot when selected. Label sits to the right in Copernicus 15px 400 #e6e8df. No background highlight on the row, no card wrapper — the radio is the only visual unit.

### Navigation Bar

**Role:** Top-of-page site navigation

Full-width Forest Dark background, no border, no shadow. RYOSUKE KONDO name mark left-aligned in #e6e8df, nav items centered/left-aligned as plain Copernicus 14–15px text for the portfolio sections, and the Filled Ivory CTA Button right-aligned. ~60–72px tall, generous breathing room. A single hairline #3b433b rule sits beneath the bar.

### Hairline Divider Rule

**Role:** Structural separator between sections and within the footer

1px solid #3b433b, full-width or content-width. The only structural line in the system — replaces borders, card edges, and section transitions that other systems would draw with shadows or backgrounds.

### Large Media Surface

**Role:** Large-format field photographs accompanying reports and the photo archive

Use field photographs on the Forest Dark canvas with no cast shadow. Include location and report context in captions. The retained large-surface radius token is ~40px; it is available for a large media container without requiring rounded photographs throughout the site.

### Footer Column Block

**Role:** Bottom-of-page link groups — Reports, Field Notes, Vision, About & Contact

Four equal columns of plain text links in Copernicus 14–15px 400 #e6e8df, separated from the body by a top hairline rule. No headings, no icons, no social-link styling beyond simple circular outlined badges in the row above. The footer sits on the same Forest Dark canvas as the rest of the site.

### Social Link Badge

**Role:** Links to verified public profiles, when provided

Small circular outline (~32px diameter, 1px #3b433b border), icon centered inside in #e6e8df. No fill, no background — the circle is implied only by the stroke.

## Do's and Don'ts

### Do

- Set all body and heading type in Copernicus (or a high-contrast transitional serif substitute) at the sizes in the type scale — never substitute a sans-serif for the running text.

- Use #101311 (Forest Dark) as the canvas for every section; do not introduce white, cool gray, or any other background tone.

- Reserve #c9ad74 (Muted Gold) exclusively for active states, in-prose links, and the active tab — never use it for fills, large surfaces, or decorative accents.

- Apply aggressive negative tracking to all display sizes (≥40px): at minimum -0.047em, scaling to -0.092em at 90px. Body sizes (15–18px) stay at near-zero tracking.

- Use the Filled Ivory CTA Button (sharp 0px corners, italic Copernicus label) as the single button variant; pair it with the Inline Link pattern for secondary actions.

- Separate sections and structure pages with 1px #3b433b hairline rules rather than borders, shadows, or background tints.

- Center key editorial blocks (hero, section headings, body paragraphs) at a 1200px max-width with generous 80–120px section gaps.

### Don't

- Do not add drop shadows, glows, or any box-shadow value to cards, buttons, or floating elements — the system is flat by design.

- Do not use border-radius on buttons, inputs, badges, or tags — keep them at 0px. The 40px radius is reserved for large media surfaces.

- Do not introduce a second accent color or a second gold shade — Muted Gold is the only chromatic note in the system.

- Do not set large display type in anything but Copernicus 400 with negative tracking — bold weights break the editorial feel.

- Do not use a sans-serif for body copy, nav items, or button labels — the serif is the voice; sans-serif ruins the broadsheet illusion.

- Do not wrap content in cards with backgrounds, borders, or padding blocks — let type sit directly on the Forest Dark canvas.

- Do not use white as a page or section background — retain the dark Forest Dark canvas.

## Surfaces

| Level | Name | Value | Purpose |

|-------|------|-------|---------|

| 1 | Forest Dark | `#101311` | Page canvas — the single base surface for the entire site |

| 2 | Ivory Ink | `#e6e8df` | Filled button surface and inverted text background |

| 3 | Forest Dark Reverse | `#101311` | Reverse-fill elements (button labels, form field text) on Ivory Ink |

## Elevation

The system intentionally avoids all box-shadows and z-axis elevation. Depth is communicated exclusively through the dark Forest Dark canvas against Ivory Ink type and a single hairline rule. A filled ivory button reads as 'pressed' through color contrast alone, not through a drop shadow — a deliberate editorial choice that keeps every page on a single typographic plane.

## Imagery

Field photography is central to the portfolio. Use photographs from the reporting itself, with accurate captions and meaningful alternative text. Present people, streets, and everyday scenes in their reporting context. Avoid decorative product mockups, stock imagery, or invented scenes. Reports and Field Notes share the same country and region classification; do not assign photographs to places they do not depict.

## Layout

The page model is centered and max-width contained at ~1200px, with the Forest Dark canvas extending full-bleed behind. The hero is a single vertical stack: centered RYOSUKE KONDO name mark, a 70–90px display headline set on two lines, a 3–4 line body paragraph at 15–18px, and a Filled Ivory CTA Button — all centered, with 40–60px of vertical breathing room between elements. Section rhythm is single-column editorial: each subsequent block is a centered headline + short paragraph, often interrupted by a full-bleed field photograph. There are no card grids, no multi-column feature blocks, no sidebars. Navigation is a flat top bar with a logo, four text links with dropdown chevrons, and a right-aligned ivory CTA button. The footer is a 4-column text link grid separated from the body by a single hairline rule.

## Agent Prompt Guide

**Quick Color Reference**

- text: #e6e8df (Ivory Ink)

- background: #101311 (Forest Dark)

- border: #3b433b (hairline rules only)

- accent: #c9ad74 (Muted Gold — links, active tab, radio dot)

- muted text: #a5ada3 (Sage Gray)

- primary action: #e6e8df (filled action)

**Example Component Prompts**

1. *Hero block*: Forest Dark (#101311) canvas, centered RYOSUKE KONDO name mark in #e6e8df, then a 70px Copernicus weight 400 headline in #e6e8df with letter-spacing -4.83px set across two lines, followed by a 18px body paragraph (line-height 1.21, letter-spacing -0.216px) in #e6e8df, then a Filled Ivory CTA Button (10px 20px padding, 0px radius, italic 15px Copernicus #101311). All elements centered, 40px vertical gap between them, max-width 1200px.

2. *Ghost tab selector*: Region tab labels (Lviv, Kyiv, Kharkiv) grouped under Ukraine in 40px Copernicus italic 400, the active tab in #c9ad74, the inactive tab in #e6e8df, separated from the report or photo list below by a 1px #3b433b hairline rule. No background, no underline, no border on the tabs themselves.

3. *Bottom-border text input*: Label above in 14px Copernicus 400 #e6e8df with required asterisk, then a transparent input with a 1px #3b433b bottom border only, 15px Copernicus placeholder text in #a5ada3. No box, no background, no rounded corners.

4. *Inline link inside a body paragraph*: A 15–18px Copernicus body sentence in #e6e8df with a single word wrapped in #c9ad74 underline — color and underline are the only differentiators from the surrounding text.

5. *Field photograph section*: Forest Dark canvas, a field photograph with its location and report caption, no shadow, max-width 800px, centered, with 80–120px of empty Forest Dark above and below.

## Editorial Direction

Use the rhythm of an editorial publication: large serif headlines, readable report text, generous whitespace, and fine divider rules. Let the reporting and photographs establish the subject. Navigation and labels should describe the portfolio's reports, field archive, vision, and profile rather than a software product or advertising service.

## Quick Start

### CSS Custom Properties

\`\`\`css

:root {

  /* Colors */

  --bg: #101311;

  --ink: #e6e8df;

  --reverse-ink: #101311;

  --muted: #a5ada3;

  --accent: #c9ad74;

  --line: #3b433b;

  /* Typography — Font Families */

  --font-copernicus: 'Copernicus', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  --font-helvetica: 'Helvetica', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Typography — Scale */

  --text-nano: 11px;

  --leading-nano: 1.3;

  --tracking-nano: 0px;

  --text-caption: 14px;

  --leading-caption: 1.3;

  --tracking-caption: 0px;

  --text-body: 16px;

  --leading-body: 1.27;

  --tracking-body: -0.16px;

  --text-body-lg: 18px;

  --leading-body-lg: 1.21;

  --tracking-body-lg: -0.216px;

  --text-subheading: 25px;

  --leading-subheading: 1.15;

  --tracking-subheading: -0.875px;

  --text-heading: 40px;

  --leading-heading: 1.08;

  --tracking-heading: -2px;

  --text-heading-lg: 48px;

  --leading-heading-lg: 1.05;

  --tracking-heading-lg: -2.69px;

  --text-heading-xl: 60px;

  --leading-heading-xl: 1.04;

  --tracking-heading-xl: -3.78px;

  --text-display: 70px;

  --leading-display: 1;

  --tracking-display: -4.83px;

  --text-display-lg: 90px;

  --leading-display-lg: 0.84;

  --tracking-display-lg: -8.28px;

  /* Typography — Weights */

  --font-weight-regular: 400;

  --font-weight-bold: 700;

  /* Spacing */

  --spacing-unit: 4px;

  --spacing-4: 4px;

  --spacing-8: 8px;

  --spacing-12: 12px;

  --spacing-16: 16px;

  --spacing-20: 20px;

  --spacing-24: 24px;

  --spacing-32: 32px;

  --spacing-36: 36px;

  --spacing-40: 40px;

  --spacing-60: 60px;

  --spacing-80: 80px;

  --spacing-100: 100px;

  --spacing-120: 120px;

  --spacing-140: 140px;

  --spacing-188: 188px;

  --spacing-220: 220px;

  /* Layout */

  --page-max-width: 1200px;

  --section-gap: 80-120px;

  --card-padding: 30px;

  --element-gap: 15px;

  /* Border Radius */

  --radius-3xl: 40px;

  /* Named Radii */

  --radius-tags: 0px;

  --radius-inputs: 0px;

  --radius-buttons: 0px;

  --radius-largesurface: 40px;

  /* Surfaces */

  --surface-background: #101311;

  --surface-ink: #e6e8df;

  --surface-reverse: #101311;

}

\`\`\`

### Tailwind v4

\`\`\`css

@theme {

  /* Colors */

  --color-background: #101311;

  --color-ink: #e6e8df;

  --color-reverse-ink: #101311;

  --color-muted: #a5ada3;

  --color-accent: #c9ad74;

  --color-line: #3b433b;

  /* Typography */

  --font-copernicus: 'Copernicus', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  --font-helvetica: 'Helvetica', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Typography — Scale */

  --text-nano: 11px;

  --leading-nano: 1.3;

  --tracking-nano: 0px;

  --text-caption: 14px;

  --leading-caption: 1.3;

  --tracking-caption: 0px;

  --text-body: 16px;

  --leading-body: 1.27;

  --tracking-body: -0.16px;

  --text-body-lg: 18px;

  --leading-body-lg: 1.21;

  --tracking-body-lg: -0.216px;

  --text-subheading: 25px;

  --leading-subheading: 1.15;

  --tracking-subheading: -0.875px;

  --text-heading: 40px;

  --leading-heading: 1.08;

  --tracking-heading: -2px;

  --text-heading-lg: 48px;

  --leading-heading-lg: 1.05;

  --tracking-heading-lg: -2.69px;

  --text-heading-xl: 60px;

  --leading-heading-xl: 1.04;

  --tracking-heading-xl: -3.78px;

  --text-display: 70px;

  --leading-display: 1;

  --tracking-display: -4.83px;

  --text-display-lg: 90px;

  --leading-display-lg: 0.84;

  --tracking-display-lg: -8.28px;

  /* Spacing */

  --spacing-4: 4px;

  --spacing-8: 8px;

  --spacing-12: 12px;

  --spacing-16: 16px;

  --spacing-20: 20px;

  --spacing-24: 24px;

  --spacing-32: 32px;

  --spacing-36: 36px;

  --spacing-40: 40px;

  --spacing-60: 60px;

  --spacing-80: 80px;

  --spacing-100: 100px;

  --spacing-120: 120px;

  --spacing-140: 140px;

  --spacing-188: 188px;

  --spacing-220: 220px;

  /* Border Radius */

  --radius-3xl: 40px;

}

\`\`\`
