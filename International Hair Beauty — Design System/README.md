# International Hair Beauty Parlor — Design System

A premium salon brand for **International Hair Beauty Parlor for Ladies & Gents**, located near AJK Bank, Lower Plate, Muzaffarabad, Pakistan. The brand serves both ladies and gents with hair, beauty, grooming, and bridal services.

> **Tagline:** Professional Hair, Beauty & Grooming Services for Ladies & Gents in Muzaffarabad.

## Sources
This design system was generated from a written brief (no codebase, Figma, or prior brand assets were provided). All visual decisions — color, type, motifs, and components — are original and tuned to the brief's requested style: *premium black, gold, cream, soft pink, and white*.

- WhatsApp: https://wa.me/923435189171
- Phone: +92 343 5189171

---

## Index

| Folder / File | What's in it |
|---|---|
| `README.md` | This file. Brand overview, content + visual fundamentals, iconography. |
| `colors_and_type.css` | All design tokens — colors, typography, spacing, radii, shadow, motion. |
| `assets/` | Logos, brand marks, monogram, decorative dividers. |
| `preview/` | Design system tab cards (colors, type, components, etc). |
| `ui_kits/website/` | Public marketing site UI kit (Home, Services, Booking, Offers). |
| `ui_kits/admin/` | Admin dashboard UI kit (Overview, Appointments, Services). |
| `SKILL.md` | Skill manifest for cross-compatible use. |

---

## CONTENT FUNDAMENTALS

**Voice.** Warm, refined, hospitable. Speaks like a senior stylist greeting a returning client — confident, never showy. Uses "we" for the salon and "you" for the guest. Avoids slang, emoji in body copy, and exclamation points outside of CTAs.

**Tone by surface.**
- *Hero / display:* poetic, short, single-line. ("Where every detail is bespoke.")
- *Service descriptions:* practical, sensory, 1–2 sentences. Names the result, not the process.
- *Buttons:* short, action-led, Title Case or UPPERCASE with letter-spacing. ("Book Appointment", "VIEW OFFERS")
- *Form labels:* sentence case, no colon. ("Full name", "Preferred date")
- *Empty / system messages:* gracious. ("No appointments yet — your day is open.")

**Casing.**
- Headings: Title Case (display serif).
- Eyebrows / section labels: ALL CAPS with `0.22em` tracking.
- Body: sentence case.
- Buttons: UPPERCASE with `0.12em` tracking for primary, Title Case for secondary/links.

**Numbers & prices.** Always written with currency prefix `PKR` (e.g. `PKR 2,500`). Old prices use strikethrough; new prices use the gold accent color. Discounts written as `−25%` with an en-dash, never `-25%`.

**Examples (lift these).**
- Hero: *Hair, beauty & grooming, crafted in Muzaffarabad.*
- Sub-hero: *A premium parlor for ladies and gents — bridal, party, and everyday care, by appointment.*
- CTA primary: `BOOK APPOINTMENT`
- CTA secondary: `View Services`
- Service card: *Bridal Makeup — Camera-ready glamour, finished by hand. Includes draping, lashes, and touch-up kit.*
- Empty state: *Your gallery awaits. Add your first photograph to begin.*

**What we never do.** No emoji in headers. No exclamation chains. No "guys", "babe", "queen". No marketing acronyms. No stacked superlatives ("ultimate amazing best").

---

## VISUAL FOUNDATIONS

**Palette.** Five-color system:
- `--ihb-black` (#0B0B0C) — hero, footer, dark surface
- `--ihb-gold` (#C9A96A) — primary accent, lines, hairline borders, prices, CTAs on dark
- `--ihb-cream` (#F6EFE3) — primary light surface (paper)
- `--ihb-pink` (#F2CFD0) — secondary accent, used sparingly for *Ladies* moments and bridal cards
- `--ihb-white` (#FFFFFF) — cards on cream, contrast surface

Gold and pink are accents, never backgrounds for large areas. Black and cream do the heavy lifting. There is one "gents" accent (charcoal) and one "ladies" accent (deep pink) used to color-code service categories.

**Typography.**
- *Italiana* — display only, hero ornament. Thin, art-deco caps.
- *Playfair Display* — H1–H3 and prices.
- *Cormorant Garamond* — italic pull-quotes and testimonials.
- *Inter* — all UI, body, labels, buttons.

Hierarchy uses font *family* shifts as much as size — serif for editorial, sans for utility.

**Backgrounds.** Mostly solid cream or white paper. Hero uses **full-bleed editorial photography** (salon interior, hands, hair detail) with a 35–55% black gradient veil from bottom for legibility. No repeating textures. No noise. Occasional **thin gold hairlines** (1px, 30% opacity) as section dividers and ornamental rules above eyebrows.

**Imagery vibe.** Warm, soft, slightly desaturated film-leaning skin tones. Never cool or blueish. Black-and-white is permitted for portrait grids. Always shot with shallow depth of field; never flat product photography.

**Animation.** Restrained. Fades and 4–8px Y-translates on scroll-in (`var(--dur-3)`, `var(--ease-out)`). Hero serif word reveals letter-by-letter on first load only. No bounces. No springs. Hover transitions 220ms.

**Hover.** Buttons: gold deepens (`--ihb-gold-deep`) and a 1px gold hairline appears. Cards: 6px lift + shadow grows from `--shadow-sm` to `--shadow-md`. Links: underline grows from 0 → 100% width left-to-right.

**Press.** 96% scale, 100ms. No color flash.

**Borders.** Default border is `rgba(42,37,38,0.12)` — almost invisible. Premium borders use `--border-gold` (gold at 45% opacity), 1px hairline. Never use heavy 2px+ borders.

**Shadows.** Soft, vertical, never colored except for `--shadow-gold` (used only on the floating WhatsApp button and primary CTAs in dark sections). Stack: xs → sm → md → lg.

**Corner radii.** Mostly **square or barely-rounded** (2–4px). The brand reads more editorial than friendly-app. Pills (`999px`) used only for tags, status badges, and the floating WhatsApp button. Cards use `8px`. Modals use `14px`. Hero panels stay sharp at 0px.

**Cards.** White on cream, `--shadow-sm`, 8px radius, no border. On hover, 6px lift. Service/offer cards have an image on top (16:10), gold price, square corners on the image (no inner radius mismatch).

**Layout.**
- Max content width: `1280px`.
- Grid: 12-col on desktop, 6-col tablet, 4-col mobile, 24px gutter.
- Section vertical rhythm: 96px desktop, 64px mobile.
- Sticky navbar: 72px height, white with 1px bottom border on scroll, transparent over hero.

**Transparency & blur.** Used in two places only:
1. Sticky navbar over hero — `backdrop-filter: blur(12px)` on a 70% white wash.
2. Image overlays — solid black at 35% opacity gradient, no blur.

**Floating WhatsApp button.** 56px circle, brand-green (#25D366) per WhatsApp guideline, drop-shadow `--shadow-gold` swapped for green-tinted shadow. Bottom-right, 24px from edges. Pulses softly once every 5s (scale 1 → 1.04 → 1).

**Color-coding.** Ladies services badge: pink pill with charcoal text. Gents services badge: charcoal pill with cream text. Package badge: gold pill with black text.

---

## ICONOGRAPHY

**No custom icon font** — we link **Lucide Icons via CDN** (https://unpkg.com/lucide@latest) as the substitution. Lucide's hairline 1.5px stroke fits the editorial, restrained brand. Flagged: *if a custom icon set is desired, please share it and we'll swap in.*

**Usage rules.**
- Stroke width: 1.5px. Never filled icons in body content.
- Size: 16px inline, 20px in nav, 24px in feature blocks, 32px in section markers.
- Color: inherits text color. On gold buttons, icons are charcoal; on black buttons, gold.
- Common icons: `scissors`, `sparkles`, `heart`, `calendar`, `clock`, `phone`, `map-pin`, `instagram`, `facebook`, `message-circle` (WhatsApp).
- We do **not** use emoji in product UI. Unicode symbols permitted: `·` (middot separator), `—` (em-dash), `★` (rating star), `✓` (success check). The star ★ is the only filled glyph allowed in ratings.

**Logo & marks.** See `assets/`:
- `logo-mark.svg` — IHB monogram (interlaced I, H, B inside a gold ring)
- `logo-wordmark.svg` — full wordmark
- `logo-stacked.svg` — vertical lockup for footer / loading
- `divider-floral.svg` — gold ornamental divider for section breaks
- `monogram.svg` — single-letter mark for favicons / stamps

**Asset substitution flag.** All logo marks are originals generated for this system; if there is an existing real-world logo for this salon, please attach it.
