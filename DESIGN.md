---
name: Simon Rook
description: Practical philosophy for people who think too much. Site and book read as one object.
colors:
  night: "#0a1120"
  night-2: "#0d1524"
  surface: "#131d30"
  surface-2: "#1a2740"
  surface-border: "#26344d"
  bone-1: "#f2ece1"
  bone-2: "#b4becd"
  bone-3: "#8591a6"
  bronze: "#c08b4f"
  bronze-bright: "#dba86a"
  bronze-dim: "#8a6236"
  marble: "#d8d2c6"
  error-rose: "#e2a0a0"
typography:
  display:
    fontFamily: "Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(44px, 6.5vw, 84px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "0.02em"
  display-book:
    fontFamily: "Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(32px, 4.5vw, 56px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(30px, 4vw, 44px)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(24px, 3vw, 32px)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  subhead:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.18
  body-lg:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  brand:
    fontFamily: "Oswald, 'Arial Narrow', sans-serif"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0.14em"
  button:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.06em"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.2em"
  meta-label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  sm: "3px"
  md: "6px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
  space-9: "96px"
  space-10: "144px"
components:
  button-primary:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "13px 26px"
  button-primary-hover:
    backgroundColor: "{colors.bronze-bright}"
    textColor: "{colors.night}"
  button-primary-lg:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.night}"
    rounded: "{rounded.sm}"
    padding: "16px 34px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bone-1}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "13px 26px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone-2}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "13px 26px"
  button-ghost-hover:
    textColor: "{colors.bone-1}"
  badge:
    backgroundColor: "transparent"
    textColor: "{colors.bronze}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "5px 12px"
  input:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.bone-1}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "clamp(20px, 3vw, 32px)"
  notice:
    backgroundColor: "rgba(26, 39, 64, 0.45)"
    textColor: "{colors.bone-2}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "24px"
  nav-link:
    textColor: "{colors.bone-3}"
    typography: "{typography.label}"
    padding: "8px 12px"
  nav-link-active:
    textColor: "{colors.bone-1}"
  social-link:
    textColor: "{colors.bone-2}"
    rounded: "{rounded.sm}"
    size: "38px"
  consent-banner:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.bone-2}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
---

# Design System: Simon Rook

## Overview

**Creative North Star: "The Untangled Thread"**

The cover of *The Stoic Mind for Overthinkers* shows a marble bust on a deep
navy field, with bronze threads that tangle behind the head and then resolve
into clean parallel lines. The site is the second half of that image: the
tangle has already been worked out, and what remains is order. One warm thread
of bronze runs through a quiet night field. It marks where to look and what to
do next, and nowhere else.

The density is low and the pace is slow on purpose. Readers arrive
over-careful, so the page gives them long serif paragraphs at a comfortable
measure, generous vertical rhythm (96px between sections), and controls that
are small, exact and never loud. Hierarchy comes from three type voices and
from the bronze accent, not from colour blocks, shadows or decoration. The one
object allowed weight and depth is the book itself.

The site and the book are meant to read as one object, so the palette and type
pairing come from the cover, and the cover image appears unaltered wherever the
book is presented.

**Key Characteristics:**
- Dark night field with a faint bronze glow in the top-right corner and a
  deeper navy pool bottom-left, fixed behind the page on desktop.
- Bronze as the single accent: eyebrows, short rules, the active nav marker,
  the primary action, list glyphs.
- Three type voices: condensed Oswald for titles, Source Serif 4 for reading,
  Inter for labels and controls.
- Flat, tonal surfaces with hairline borders. The book cover is the only
  lifted object.
- Small corners (3px), no pills, no rounded cards.

## Colors

A cool, low-chroma navy field lit by one warm bronze, with warm bone type.

### Primary
- **Thread Bronze** (`bronze`): the accent. Primary button fill, eyebrow
  labels, the 80px short rule above section headings, the active nav underline,
  checkmark and info glyphs, the pull-quote edge, part names in the contents
  list.
- **Bright Thread** (`bronze-bright`): the lit state of bronze. Links, primary
  button hover, the focus ring, the book subtitle, form success messages.
- **Tarnished Thread** (`bronze-dim`): bronze at rest in a supporting role.
  Secondary button outline, badge border, the reader-note left edge, the fading
  long rule.

### Neutral
- **Night Field** (`night`): the page background everywhere. Header glass is
  this colour at 85% opacity.
- **Deep Field** (`night-2`): one step up from night, used only as the inside
  of text inputs.
- **Panel Navy** (`surface`): panels and the contact form card.
- **Raised Navy** (`surface-2`): the consent banner and skip link; also the
  colour of the bottom-left atmosphere pool.
- **Hairline** (`surface-border`): every 1px border and divider: header
  bottom, panel and input edges, contents rows, book-card separators, footer
  top, ghost button ring.
- **Bone** (`bone-1`): headings, the brand mark, emphasised words, contents
  chapter titles, input text, and hover state for links. The brightest colour
  on the site; nothing is pure white.
- **Mist** (`bone-2`): default body text, ledes, feature-list text, notice
  text, ghost button labels.
- **Slate** (`bone-3`): tertiary text: nav links at rest, metadata labels,
  pull-quote citations, chapter numbers, form hints and "optional" tags. It is
  tuned to stay at or above 4.5:1 on Panel Navy (5.29:1).
- **Bust Marble** (`marble`): the statue tone from the cover. Defined in the
  palette and reserved; no component uses it yet.
- **Error Rose** (`error-rose`): form error messages only. The one colour
  outside the cover palette.

### Named Rules
**The One Thread Rule.** Bronze is the only accent hue. It marks a point,
an edge or a single action; the primary button is the largest bronze area on
any screen. No second accent colour, and no bronze section backgrounds.

**The No Pure White Rule.** Bone (`bone-1`) is the ceiling for text
brightness, and Night Field is the floor for backgrounds. Never `#fff` or
`#000`.

## Typography

**Display Font:** Oswald (with Arial Narrow, sans-serif)
**Body Font:** Source Serif 4 (with Georgia, serif)
**Label/UI Font:** Inter (with system-ui, sans-serif)

**Character:** A condensed, upright sans echoes the cover title and gives
headings a carved, monumental feel; a transitional serif with an optical-size
axis carries the long reading copy warmly. Inter stays small and spaced, doing
the clerical work of labels and buttons. All three are self-hosted variable
fonts.

### Hierarchy
- **Display** (Oswald 400, `clamp(44px, 6.5vw, 84px)`, 1.06, +0.02em,
  uppercase): the author name in the home hero only.
- **Display Book** (Oswald 400, `clamp(32px, 4.5vw, 56px)`, 1.08, +0.01em,
  uppercase): a book's title on its own page. Book-card titles use the same
  uppercase treatment at Title size.
- **Headline** (Oswald 500, `clamp(30px, 4vw, 44px)`, 1.18, −0.01em): page
  `h1` on inner pages. Mixed case.
- **Title** (Oswald 500, `clamp(24px, 3vw, 32px)`, 1.18, −0.01em): section
  `h2`. Mixed case.
- **Subhead** (Source Serif 4 600, 21px, 1.18): `h3`. The one heading level
  that switches to the serif.
- **Body Large** (Source Serif 4 400, 19px, 1.6): ledes, the hero
  sub-paragraph (max 46ch), pull quotes and the italic book subtitle.
- **Body** (Source Serif 4 400, 17px, 1.65): all reading copy, held to a 66ch
  measure.
- **Body Small** (Source Serif 4 400, 15px): the reader note, contents
  chapters, metadata values, footer.
- **Brand** (Oswald 500, 26px, +0.14em, uppercase): the "SIMON ROOK" mark in
  the header; 20px/400 in the footer.
- **Button** (Inter 600, 13px, +0.06em, uppercase): all buttons; 14px for
  large, 12px for small.
- **Label** (Inter 600, 12px, +0.2em, uppercase): eyebrows, nav links, part
  names, badges, the "Author" role under the brand mark (10px there).
- **Meta Label** (Inter 600, 12px, +0.06em, uppercase): metadata terms
  (Format, Published, Length) and pull-quote citations.

### Named Rules
**The Three Voices Rule.** Oswald titles, Source Serif reads, Inter labels.
Body copy is never set in Inter or Oswald, and Inter never sets a heading.

**The Eyebrow and Rule Rule.** A section opens with a bronze Label eyebrow,
then an 80px × 2px bronze rule, then the Oswald heading. Keep the three in
that order.

## Layout

A single centred column, max 1140px wide, with side gutters of
`clamp(16px, 3vw, 32px)`. Pages start 64px below the header and end 96px above
the footer; sections are separated by 96px (48px for a small section). Reading
text never runs wider than 66ch; ledes stop at 62ch, pull quotes at 52ch. Text
pages narrow the whole column to 780px.

Two-column grids are used only where the book is present: the home hero (copy
beside a cover of up to 380px), the book page (a 320px sticky cover-and-buy
aside at `top: 112px`, beside the main column), and book cards (240px cover
beside the body). Everything else stacks in a flex column with a 24px gap.

Spacing follows a 4px-based scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.

**Responsive.** At 900px and below, every two-column grid collapses to one;
the cover moves above the hero copy at max 260px; the book aside stops being
sticky; the header nav folds behind a 42px menu toggle and opens as a stacked
list with hairline separators; the footer centres. At 480px, buttons in a
button row go full width and the metadata list becomes a single column. The
fixed background stops being fixed below 900px.

## Elevation & Depth

Depth comes from tone, not shadow. The page is Night Field; panels step up to
Panel Navy; the consent banner and skip link step up again to Raised Navy;
every edge is a 1px Hairline. The atmosphere is two large, soft radial
gradients behind everything: a 12% bronze glow from the top right and a navy
pool at the bottom left. The sticky header is frosted glass (Night Field at
85%, 14px backdrop blur) over a hairline.

### Shadow Vocabulary
- **Book** (`0 24px 60px rgba(0,0,0,0.6), 0 2px 0 rgba(242,236,225,0.06)`):
  the cover image at rest, with a faint bone top highlight and a 1px bone
  border at 8%.
- **Book lifted** (`0 32px 70px rgba(0,0,0,0.65), 0 2px 0 rgba(242,236,225,0.1)`):
  a linked cover on hover, together with a 6px rise.
- **Floating banner** (`0 12px 40px rgba(0,0,0,0.45)`): the fixed consent
  banner only, because it overlays content.

### Named Rules
**The Only Lifted Object Rule.** The book cover is the only in-flow element
with a shadow. Panels, cards, notices and buttons stay flat; a new shadow is
justified only by an element that floats over the page.

## Shapes

Corners are barely softened. Controls, inputs, badges, social icons, notices
and the cover itself use a 3px radius; panels and the consent banner use 6px.
Nothing is rounder. Larger radius and pill tokens exist in the stylesheet but
are unused, and should stay that way.

Lines do the structural work: 1px hairlines for edges and rows, a 2px bronze
left edge for quotations and the reader note, a 2px bronze underline for the
active nav item, and the 80px short rule under eyebrows. The long `.rule`
divider fades from Tarnished Thread to transparent across its width, the
thread straightening out.

## Components

### Buttons
Quiet and exact: small corners, spaced uppercase Inter, restrained hover.
- **Shape:** gently squared (3px).
- **Primary:** Thread Bronze fill with Night Field text, 13px × 26px padding
  (16px × 34px large, 9px × 18px small), with an optional 16px leading icon
  at an 8px gap.
- **Hover / Focus:** primary brightens to Bright Thread and rises 1px;
  secondary's ring brightens and rises 1px; ghost's ring and label brighten
  without moving. Focus everywhere is a 2px Bright Thread outline at 3px
  offset.
- **Secondary:** transparent, Bone label, 1px inset ring in Tarnished Thread.
  Used beside a primary when the second action still matters ("About Simon").
- **Ghost:** transparent, Mist label, 1px inset Hairline ring. For tertiary
  routes ("Full details", "Get in touch", "Decline").
- **Disabled:** 40% opacity (50% on the form submit), no pointer events.

### Badge
- **Style:** transparent, Label type in Thread Bronze, 1px Tarnished Thread
  border, 3px corners, 5px × 12px padding. A neutral variant uses Slate text
  and a Hairline border.
- **Use:** availability status above a book title ("Available now").

### Cards / Containers
- **Panel:** Panel Navy, 1px Hairline, 6px corners, `clamp(20px, 3vw, 32px)`
  padding, no shadow. Holds the contact form.
- **Book card:** not a box. A cover-and-body grid separated from the next card
  by a hairline and 64px of space; the last card has neither.

### Inputs / Fields
- **Style:** Deep Field fill, 1px Hairline, 3px corners, 12px × 16px padding,
  Body type in Bone. Textareas start at 160px and resize vertically.
- **Label:** Inter 500 at 15px in Bone above the field; an "optional" tag in
  Slate Meta Label sits beside it, and hints sit below in 12px Inter Slate.
- **Focus:** the outline is replaced by a Thread Bronze border.
- **Status:** a line beside the submit button in Mist; Bright Thread on
  success, Error Rose on failure.

### Navigation
- **Desktop:** Label type in Slate, 8px × 12px padding, 2px transparent
  underline. Hover brightens to Bone; the active page is Bone with a Thread
  Bronze underline. A 1px × 20px hairline divides the nav from the social
  icons.
- **Social icons:** 38px squares, 3px corners, Hairline border, 17px Mist
  glyph; hover turns the glyph Bright Thread and the border Thread Bronze.
- **Mobile (≤900px):** a 42px bordered toggle swaps a menu glyph for a close
  glyph by crossfade; the panel expands below the brand by height and opacity,
  with stacked links on hairline separators and the social row centred.

### Reader Note (signature)
The disclaimer that accompanies every description of book content. A grid of
an 18px bronze info glyph and Body Small text in Mist, on Raised Navy at 45%
with a Hairline border, a 2px Tarnished Thread left edge and 3px corners,
24px padding, capped at the 66ch measure. Present but quiet; never styled as
a warning.

### Pull Quote (signature)
Body Large italic in Bone, a 2px Thread Bronze left edge with 24px inset, max
52ch, followed by a Meta Label citation in Slate.

### Contents List (signature)
Parts and chapters as hairline-ruled rows. Part names in bronze Label type;
chapters in Body Small Bone with a 2.25rem column of tabular Slate numbers.
Unchaptered parts show a Body Small note in Mist instead.

### Book Cover (signature)
The cover image, unaltered, at 3px corners with a 1px bone border at 8% and
the Book shadow. When it links, hover lifts it 6px over 420ms.

### Feature List
Unbulleted rows of a 22px glyph column and Mist text at a 16px gap. Bronze
check glyphs for what the book gives; bronze minus glyphs for what the books
won't do.

## Do's and Don'ts

### Do:
- **Do** open sections with a bronze eyebrow, the 80px short rule, then the
  Oswald heading (The Eyebrow and Rule Rule).
- **Do** set reading copy in Source Serif 4 at 17px / 1.65 in Mist, held to
  66ch.
- **Do** keep every border a 1px Hairline and every corner 3px (6px for
  panels).
- **Do** show the book cover unaltered, with the Book shadow, wherever a title
  is presented.
- **Do** render the reader note with the Reader Note component on any page or
  card that describes book content.
- **Do** underline a link that sits inside a sentence, since Bright Thread and
  Mist are too close in lightness to rely on colour alone.
- **Do** keep tertiary Slate text at 4.5:1 or better on whatever surface it
  sits on.
- **Do** keep motion short and eased (`cubic-bezier(0.16, 1, 0.3, 1)`, 120 /
  220 / 420ms) and let the reduced-motion rule switch it off.

### Don't:
- **Don't** introduce a second accent hue or fill a section with bronze
  (The One Thread Rule). Error Rose is for form errors only.
- **Don't** use pure white or pure black anywhere.
- **Don't** put shadows on panels, cards, notices or buttons (The Only Lifted
  Object Rule).
- **Don't** use rounded cards, pill buttons or the unused large radius tokens.
- **Don't** set body copy in Inter or Oswald, or headings in Inter (The Three
  Voices Rule).
- **Don't** uppercase serif text or the mixed-case `h1`/`h2` headings;
  uppercase belongs to the display titles, the brand mark and Inter labels.
- **Don't** load fonts from a CDN; all three families are self-hosted.
