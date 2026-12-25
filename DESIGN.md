---
name: Marrakech Proposal
description: Luxury proposal planning in Marrakech, dressed as a woven blush wedding blanket.
colors:
  wool: "#F2C9CF"
  wool-light: "#FAE6E9"
  card: "#FFF7F8"
  band: "#C96A80"
  madder: "#B04E68"
  berry: "#6A2139"
  plum: "#7A2E45"
  muted: "#8A3A54"
  sequin: "#E9E4E6"
  pick-pale: "#F7DDE1"
  pick-rose: "#E7A4B3"
  error: "#B3263F"
  error-text: "#A3203A"
typography:
  display:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "60px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.005em"
  title:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.005em"
  quote:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.4
  caps:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "14px"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  field: "10px"
  pill: "999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "56px"
  panel: "32px"
  section: "80px"
  section-lg: "112px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.plum}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "15px 30px"
  button-primary-hover:
    backgroundColor: "{colors.berry}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.berry}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  link-thread:
    textColor: "{colors.berry}"
  caption:
    backgroundColor: "{colors.card}"
    textColor: "{colors.berry}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  panel:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel}"
  field-input:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.berry}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  band:
    backgroundColor: "{colors.band}"
    height: "22px"
  band-alt:
    backgroundColor: "{colors.madder}"
    height: "30px"
  band-thin:
    backgroundColor: "{colors.band}"
    height: "10px"
  sequins:
    backgroundColor: "{colors.sequin}"
    height: "20px"
---

# Design System: Marrakech Proposal

## Overview

**Creative North Star: "The Handira"**

The page is built as a handira, the woven Berber wedding blanket. Every ground is wool, with a fine weft and warp drawn in repeating gradients rather than a flat fill. Sections are joined by woven rose-madder bands, each followed by a single row of sewn silver sequins. Photographs are hung on the cloth as panels: a pale card with a soft berry shadow, sometimes a woven strip along the top edge, and fringe falling from the bottom. Type is set in berry ink. Marcellus roman capitals carry the ceremony and Figtree carries the reading.

The whole system stays in one warm pink family, from blush wool up to deep berry, and never goes dark or moody. The only saturated field is a single madder section for the couples' testimonials. Motion is used once: the top band weaves in from left to right and the hero photo hangs down into place, with its fringe swaying once. Everything else holds still.

The build rejects the usual pattern for this category, a darkened full-bleed photo with a white serif headline and a frosted form card. Here the photo hangs on the cloth beside a working form, and nothing sits on top of the photograph except a small sequin caption.

**Key Characteristics:**
- Woven wool grounds (`.wool`, `.wool-light`, `.wool-madder`), never flat fills
- A woven band plus one sequin row as the seam between every section
- Square hung panels with fringe below and an optional woven top edge
- Marcellus display at weight 400, Figtree body, berry ink throughout
- Berry pills only for the two real actions: sending the request and opening WhatsApp

## Colors

One tone family, from blush wool to berry ink, with silver sequins as the only cool note.

### Primary
- **Plum Pill** (#7A2E45): Fill of the primary pill buttons and the floating WhatsApp button.
- **Berry Ink** (#6A2139): All headings and body ink, focus rings, selection, and the hover state of primary pills.

### Secondary
- **Rose Band** (#C96A80): Warp of the woven bands, fringe threads, the underline of thread links, dividers at 30 to 40% alpha.
- **Madder** (#B04E68): The wider `.band--alt` field, the one drenched testimonials ground (`.wool-madder`), field focus border.
- **Band picks** (#F7DDE1 pale, #E7A4B3 rose): The thin picks woven between warp threads in every band. Used only inside bands.

### Tertiary
- **Sequin Silver** (#E9E4E6): Sewn sequins, the caption dot, rings around the step numbers and the floating WhatsApp button.

### Neutral
- **Blush Wool** (#F2C9CF): Page ground and odd sections.
- **Pale Wool** (#FAE6E9): Alternate sections, the mobile menu, notices inside the form.
- **Card** (#FFF7F8): Hung panels, captions, the modal, FAQ toggles.
- **Muted Berry** (#8A3A54): Sublines, supporting body copy, field labels and placeholders (about 5:1 on Blush Wool).
- **Error** (#B3263F border, #A3203A text): Invalid fields and their messages only.

### Named Rules
**The One Tone Rule.** Every surface is a wool, a card or madder; no greys, no dark grounds, no second hue family.

**The Single Madder Field Rule.** `.wool-madder` grounds exactly one section (the testimonials), with white type on it. Every other section alternates `.wool` and `.wool-light`.

## Typography

**Display Font:** Marcellus (with Georgia, serif), always at weight 400. Its flared roman capitals match the logo lettering.
**Body Font:** Figtree (with system sans), weights 400, 500 and 600, plus 400 italic.

### Hierarchy
- **Display** (Marcellus 400, 40 / 52 / 60px by breakpoint, line-height 1.08, tracking 0.005em, balanced wrap): Hero headline only.
- **Headline** (Marcellus 400, 40px rising to 52 to 56px from md): Section titles.
- **Title** (Marcellus 400, 21 to 28px): Panel titles, step titles, FAQ questions, form headings.
- **Quote** (Marcellus 400, 24px rising to 32px, line-height 1.35): The lead testimonial only.
- **Body** (Figtree 400, 15 to 18px, line-height 1.65, measure 62ch): Reading copy, mostly in Muted Berry.
- **Label** (Figtree 600, 0.8rem): Form field labels in Muted Berry.
- **Caps** (Marcellus uppercase, 13 to 18px, tracking 0.14em): The wordmark and testimonial names. Nothing else.

**The Roman Capital Rule.** Marcellus is never bolded and never italicised. Hierarchy comes from size alone.

## Layout

The content sits in a 1320px container with 20, 32 and 56px side gutters at the base, sm and lg breakpoints. Sections stack vertically with 80px of padding top and bottom, 112px from md, and each section opens with its seam. On desktop the hero is a two-column grid: the headline and hung photo on the left, a sticky 420px form panel on the right (sticky top 104px). On phones the order is headline, photo, then form. Content sections use a 12-column grid, usually 5/7 or 6/6, with the heading in the left columns. The proposals gallery is three offset columns (the middle column drops 64px, the third 24px), giving a hung-on-a-line rhythm. The header is sticky: a thin band, then a 68 to 76px bar on wool. Full navigation shows from xl (1280px) and a slide-in pale-wool menu replaces it below that. Anchor scrolling allows 96px for the header.

## Elevation & Depth

Depth comes from the cloth: wool texture, woven bands and panels that hang. Shadows are soft, berry-tinted and drop downward, as if each panel hangs a little away from the cloth. They are never hard offsets and never grey.

**Shadow Vocabulary**
- **Hung panel** (`0 18px 40px -18px rgba(106,33,57,0.35)`): Every `.panel`.
- **Pill** (`0 10px 22px -10px rgba(106,33,57,0.55)`, hover `0 14px 26px -12px rgba(106,33,57,0.6)`): Primary buttons.
- **Header** (`0 8px 20px -16px rgba(106,33,57,0.5)`): Sticky header on scroll.
- **Step bead** (`0 6px 14px -6px rgba(106,33,57,0.45)`): Numbered step circles.
- **Floating action** (`0 12px 28px -10px rgba(106,33,57,0.7)`): The floating WhatsApp button.
- **Dialog** (`0 30px 60px -20px rgba(106,33,57,0.6)`): The experience modal.

**The Berry Shadow Rule.** Every shadow is tinted with berry (rgba 106,33,57), and sits low with a negative spread.

## Shapes

Hung panels are square-cornered, because they are cut cloth. Everything a hand touches is round: pill buttons and captions (999px), the step beads, FAQ toggles and the floating button (full circles). Form fields use a 10px radius. The band and sequin patterns are drawn with repeating linear and radial gradients, so seams stay sharp at any width. Fringe is a 30px strip of 3px threads every 8px, inset 6px from each side and masked to fade out below the panel.

## Components

### Seam (signature)
A woven band (22px, rose warp with pale and rose picks) or its wider variant `.band--alt` (30px, madder field with a pale double pick), always followed by exactly one 20px sequin row. Sections alternate the two weaves. The hero seam weaves in on load. A 10px `.band--thin` serves as the header edge, the modal top, the commitment list markers and the process warp line.

### Hung Panel (signature)
A Card fill with the hung-panel shadow and square corners. `.panel--hung` adds fringe below, and the panel then needs about 32px of bottom margin so the fringe can fall. `.panel-top` adds a 12px woven strip along the top edge and marks panels that hold the form. Photo panels use 16:10, 16:9, 3:2, 4:3 or 4:5 crops. Clickable panels scale the image to 1.03 over 700ms on hover and underline the title in rose.

### Caption
A Card pill (8px 14px, 13px Figtree, line-height 1) with a 9px sequin dot. It names the place and the light, and is placed top-left on a photo. The sequin dot is also the bullet for highlight lists.

### Buttons
- **Primary pill:** Plum fill, white Figtree 600 at 0.98rem, 15px 30px padding, pill shape, pill shadow. On hover it turns Berry and lifts 1px; it returns on press. When disabled it drops to 60% opacity with a not-allowed cursor. The header variant is compact (10px 20px, 14px).
- **Secondary pill:** Transparent, berry text, 1px border at 35% berry, 14px 26px. On hover it gets a 50% white wash and a full berry border. Used only next to a primary pill, as in the modal.
- **Thread link:** Berry Figtree 500 with a 2px Rose Band underline, offset 0.22em. The underline turns Berry on hover. This is how every secondary action, including inline WhatsApp links, is drawn.

### Inputs
White fill, 1px border at 35% madder, 10px radius, 12px 14px padding, 1rem Figtree in berry with Muted Berry placeholders. On focus the border turns Madder with a 3px halo at 18% madder. On error the border turns Error with a 3px halo at 15%, and a 0.8rem message in Error text sits 6px below. The phone field wraps the same treatment around a country picker. Form-level success and failure notices sit on Pale Wool with a rose border.

### Navigation
The wordmark is in caps with a 12px subline. Desktop links are 14.5px berry and get a 2px rose underline on hover. The header WhatsApp pill is always present. The mobile menu slides in from the right on Pale Wool, opens with a seam, and lists its items as 30px Marcellus.

### Process Steps
Four steps strung along one thin band (the warp). Each step has a 44px Card bead with a Marcellus numeral, a 2px sequin ring and the step-bead shadow.

### Dialog
A 560px Card sheet over a 55% berry scrim. It has a thin band at the top, a 16:10 photo, a title, highlights with sequin bullets, and a primary pill next to a secondary pill. It enters with a spring (stiffness 260, damping 24) from scale 0.94 and 20px down.

### Motion
One authored moment. `weave-in` reveals the hero band left to right through a clip-path over 1.1s (the sequin row follows 0.15s later). `hang-in` drops the hero photo 14px and fades it in over 0.9s after 0.35s, then the fringe sways once over 1.6s. Everything uses `cubic-bezier(0.16, 1, 0.3, 1)`. Under reduced motion all three are removed, smooth scrolling is turned off, and transitions collapse to near zero.

## Do's and Don'ts

### Do:
- **Do** ground every section in `.wool` or `.wool-light`, alternating, and open it with a band and one sequin row.
- **Do** hang photographs as square `.panel` cards with the berry shadow (`0 18px 40px -18px rgba(106,33,57,0.35)`), with fringe and room below for it.
- **Do** set headings in Marcellus 400 in Berry Ink (#6A2139), and reading copy in Figtree at 15 to 18px within 62ch.
- **Do** keep the form and WhatsApp as equal primary actions, both as Plum pills (#7A2E45, 999px).
- **Do** draw secondary actions as thread links with a 2px Rose Band (#C96A80) underline.
- **Do** caption photos with the sequin-dot Card pill, naming the place and the light.

### Don't:
- **Don't** use flat fills, grey or dark grounds, or any hue outside the blush-to-berry family.
- **Don't** put more than one sequin row under a band, or use sequins and band picks anywhere else.
- **Don't** use `.wool-madder` for more than the one testimonials section.
- **Don't** darken a photo and lay a headline over it. Only the small caption may sit on an image.
- **Don't** use primary pills for anything but sending the request, reserving an experience, or opening WhatsApp.
- **Don't** bold or italicise Marcellus, or use caps for anything but the wordmark and testimonial names.
- **Don't** use grey or hard-offset shadows. Every shadow is berry-tinted, soft and low.
- **Don't** add animation beyond the hero weave and hang.
