---
name: Gilded Kineticism
colors:
  surface: '#091515'
  surface-dim: '#091515'
  surface-bright: '#2f3c3b'
  surface-container-lowest: '#051010'
  surface-container-low: '#111e1d'
  surface-container: '#152221'
  surface-container-high: '#202c2c'
  surface-container-highest: '#2b3736'
  on-surface: '#d7e5e4'
  on-surface-variant: '#cec5b6'
  inverse-surface: '#d7e5e4'
  inverse-on-surface: '#263332'
  outline: '#989082'
  outline-variant: '#4c463b'
  surface-tint: '#dcc48c'
  primary: '#f9e0a6'
  on-primary: '#3d2e04'
  primary-container: '#dcc48c'
  on-primary-container: '#625023'
  inverse-primary: '#6e5c2e'
  secondary: '#d3c1cf'
  on-secondary: '#382d37'
  secondary-container: '#524550'
  on-secondary-container: '#c5b3c0'
  tertiary: '#81f6ed'
  on-tertiary: '#003734'
  tertiary-container: '#62d9d1'
  on-tertiary-container: '#005d59'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f9e0a6'
  primary-fixed-dim: '#dcc48c'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#554519'
  secondary-fixed: '#f0ddeb'
  secondary-fixed-dim: '#d3c1cf'
  on-secondary-fixed: '#221822'
  on-secondary-fixed-variant: '#4f434e'
  tertiary-fixed: '#80f5ed'
  tertiary-fixed-dim: '#62d9d1'
  on-tertiary-fixed: '#00201e'
  on-tertiary-fixed-variant: '#00504c'
  background: '#091515'
  on-background: '#d7e5e4'
  surface-variant: '#2b3736'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  mono-data:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  container-max: 1280px
---

## Brand & Style

The design system embodies a "Refined Warm Industrial" aesthetic. It moves away from the harshness of traditional cyberpunk into a sophisticated, high-contrast urban environment. The brand personality is technical, precise, and premium—evoking the feeling of a boutique engineering firm or a high-end architectural studio working in a late-night metropolis.

The visual style is a fusion of **Minimalism** and **Glassmorphism**, utilizing heavy dark backgrounds to make the warm gold and vibrant teal accents feel like focused light sources. Expect generous whitespace, precise technical detailing, and a layout that feels engineered rather than merely decorated. The emotional response should be one of focused calm and expensive utility.

## Colors

The palette is anchored by a deep industrial **Background (#171717)**, providing a void-like canvas for high-contrast elements. 

- **Primary (#DCC48C):** A warm, metallic gold used for core branding, primary calls to action, and critical highlights. It provides the "warm industrial" heart of the system.
- **Secondary (#594C57):** A muted, dusty violet-brown used for secondary actions and subtle structural elements, bridging the gap between the dark background and the warm primary.
- **Tertiary/Accent (#62D9D1):** A vibrant teal used sparingly for success states, data visualization, or to draw the eye to interactive "hotspots."
- **Neutral (#4C5958):** A slate-like "Background Light" used for container surfaces, borders, and inactive states to create depth without sacrificing the dark-mode integrity.

## Typography

This design system exclusively utilizes **Space Grotesk** to maintain a technical, geometric edge. The typography is the primary vehicle for the "Industrial" vibe.

Headlines should be set with tight tracking to feel impactful and structural. Body copy remains legible but retains its characteristic geometric quirks. Use the **label-caps** style for section headers and small navigational cues to evoke technical blueprints. For numerical data or status indicators, use the medium-weight "mono-data" style to reinforce the precision-engineered aesthetic.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop, transitioning to a fluid model on mobile. A 12-column system is used for desktop to allow for complex, asymmetrical arrangements that mimic architectural drafting.

Spacing is governed by an 8px rhythmic scale. On desktop, large 64px margins create a "gallery" feel, framing the content as if it were a high-end display. Gutters are kept generous at 24px to ensure the technical typography has sufficient "air." Mobile layouts should prioritize verticality, collapsing secondary columns into a single-stack view while maintaining at least 16px of horizontal breathing room.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Glassmorphism**. Rather than traditional drop shadows, depth is created by:

1.  **Base Layer:** The deep #171717 background.
2.  **Surface Layer:** Cards and containers using #4C5958 at varying opacities (usually 40-60%) with a backdrop blur (12px to 20px) to create a frosted, industrial glass effect.
3.  **Accent Elevation:** Interactive elements may feature a very subtle, diffused glow using the Primary (#DCC48C) or Tertiary (#62D9D1) colors to simulate light emitting from a screen or dial.
4.  **Structural Lines:** Use 1px borders in #4C5958 or low-opacity white to define edges instead of heavy shadows.

## Shapes

The shape language is "Soft-Industrial." While the aesthetic is technical, we avoid sharp 0px corners to maintain the "refined" and "warm" qualities requested. 

The standard corner radius is **0.25rem (4px)** for inputs and buttons, providing a precision-milled look. Larger containers like cards use **0.5rem (8px)**. Circular elements (pills) are reserved strictly for status indicators (chips) and floating action buttons to provide a point of contrast against the otherwise rectangular, grid-locked layout.

## Components

- **Buttons:** Primary buttons use a solid #DCC48C fill with black text. Secondary buttons use a #4C5958 border with #DCC48C text. Interaction states should involve a subtle brightness increase rather than a color shift.
- **Input Fields:** Dark #171717 backgrounds with a 1px #4C5958 border. On focus, the border transitions to #62D9D1 (Teal) to signal activity.
- **Cards:** Utilize the glassmorphic style—semi-transparent #4C5958 with a 1px border. No shadows; depth is strictly tonal and blur-based.
- **Chips:** Small, pill-shaped elements. Use #594C57 for category tags and #62D9D1 for "Active" or "Online" status indicators.
- **Lists:** Separated by thin 1px #4C5958 horizontal rules. Hover states should use a subtle #DCC48C left-border accent (4px width) to indicate selection.
- **Data Visuals:** Use #62D9D1 for primary data lines/bars, contrasted against #DCC48C for goal markers or highlights.