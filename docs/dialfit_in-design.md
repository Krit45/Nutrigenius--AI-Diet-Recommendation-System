---
version: alpha
name: DialFit Health
description: A calm, editorial health-tech system that pairs clinical trust with warm accent moments.
colors:
  primary: "#152A48"
  primary-soft: "#223A5F"
  secondary: "#5A6B64"
  tertiary: "#DB2777"
  accent-warm: "#D98B1A"
  neutral: "#F4F7FB"
  surface: "#FFFFFF"
  surface-muted: "#E9EEF6"
  on-surface: "#152A48"
  on-surface-muted: "#5A6B64"
  border: "#D7E0EE"
  success: "#60B28A"
  error: "#D84B4B"
typography:
  headline-display:
    fontFamily: "Cormorant Garamond"
    fontSize: "47px"
    fontWeight: 600
    lineHeight: 49.82px
    letterSpacing: "-0.705px"
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.36px"
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 34px
  headline-sm:
    fontFamily: "Times New Roman"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 25px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 26.4px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "0.08em"
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "9px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.01em"
rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 24px
  full: 9999px
spacing:
  xs: 2px
  sm: 10px
  md: 18px
  lg: 22px
  xl: 38px
  gutter: 24px
  section: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
    height: "42px"
  button-secondary-hover:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "20px"
  card-muted:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "20px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  chip:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  badge-accent:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  callout:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "16px"
# DialFit Health

## Overview
DialFit feels trustworthy, modern, and slightly editorial, with a clinical core softened by warm, human accents. The interface is light and airy, using generous whitespace, rounded containers, and a mix of serif headlines with clean sans-serif support to signal both expertise and approachability. It is designed for health-conscious users who want guidance without feeling overwhelmed.

## Colors
- **Primary (#152A48):** A deep navy-ink used for navigation, key headlines, buttons, and other trust-building UI. It anchors the system with a serious, medical-tech tone.
- **Secondary (#5A6B64):** A muted slate-green neutral for supporting text and links. It keeps the interface calm and readable without competing with the primary color.
- **Tertiary (#DB2777):** A vivid pink accent used sparingly for “NEW” labels, promotional chips, and attention-grabbing highlights. It adds energy and warmth.
- **Accent-warm (#D98B1A):** An earthy amber used for campaign copy, pills, and special offers. It provides a friendly contrast to the cooler primary palette.
- **Surface (#FFFFFF):** The base canvas for cards, forms, and the page background. White space is a major part of the visual identity.
- **Neutral (#F4F7FB):** A soft cool off-white used for subdued panels, chip backgrounds, and large light sections.
- **Surface-muted (#E9EEF6):** A pale blue-gray for secondary blocks and subtle UI layers.
- **Border (#D7E0EE):** A faint cool border color for cards, inputs, and button outlines. It keeps boundaries visible without feeling heavy.
- **On-surface (#152A48):** The default text color for strong readability and brand consistency.
- **On-surface-muted (#5A6B64):** The quieter text tone for descriptions, metadata, and helper text.
- **Success (#60B28A):** A gentle green used for status dots and confirmation cues.
- **Error (#D84B4B):** Reserved for validation and negative states; it should remain rare.

## Typography
DialFit uses a strong editorial pairing: Cormorant Garamond for expressive headlines and Plus Jakarta Sans for interface text. The serif display face gives the brand a premium, slightly magazine-like voice, while the sans-serif keeps controls and body copy crisp and readable.

- **Headline display / headline-lg / headline-md:** Use Cormorant Garamond for landing page storytelling and large marketing statements. These styles should feel elegant, confident, and spacious, with slightly tightened letter spacing on the largest size.
- **Headline-sm:** Uses Times New Roman as a narrow fallback-style heading treatment for smaller editorial moments where a serif voice is still desired.
- **Body-lg / body-md / body-sm:** Use Plus Jakarta Sans for paragraphs, supporting copy, form hints, and panel descriptions. The body copy is relatively generous in line height, which keeps the layout breathable and easy to scan.
- **Label-lg / label-md / label-sm:** Use Plus Jakarta Sans with heavier weights and tighter line heights for buttons, chips, badges, and navigation labels. Uppercase, spaced-out micro-labels work well for small category pills and trust markers.
- **Caption:** Use for fine-print or explanatory notes under forms and cards. Keep it quiet and supportive rather than decorative.

## Layout
The layout is centered and marketing-led, with a two-column hero arrangement on a wide canvas. Content is framed by large outer margins and substantial vertical spacing, giving the page a high-end, uncluttered feel.

Spacing follows a soft, deliberate rhythm based on 2px, 10px, 18px, 22px, and 38px increments, with larger section breathing room around major blocks. Cards and inputs use consistent internal padding in the 18px to 20px range, while CTA areas can expand slightly more for prominence.

The overall system prefers fixed-feeling content blocks over dense fluid grids: wide hero copy on the left, product/mockup illustration on the right, and stacked cards beneath. Forms and supporting modules are compact but never cramped.

## Elevation & Depth
Depth is subtle and mostly achieved through borders, soft shadows, and layered white surfaces rather than dramatic elevation. Cards use thin cool borders and light shadowing to separate them from the background without breaking the calm tone.

Primary CTAs rely on contrast more than shadow, while panel containers and feature cards use gentle tonal changes to create hierarchy. The result is a clean, trustworthy interface that feels polished rather than glossy.

## Shapes
The shape language is rounded and friendly. Larger cards use an 18px radius, forms sit in the 12px range, and pills/buttons move toward full rounding for a soft, approachable feel.

Overall, the system balances organic softness with structured geometry: nothing is sharp, but nothing becomes overly bubbly. This keeps the brand professional while still feeling human.

## Components
- **Buttons:** Primary buttons use `button-primary` with a solid navy background, white text, and a fully rounded pill shape. Secondary buttons use `button-secondary` with a white fill and subtle border, preserving the pill silhouette while reducing emphasis. Link buttons use `button-link` for low-priority actions such as text links and footer-style navigation.
- **Button sizing:** Keep buttons at a minimum height of 42px and favor medium horizontal padding so labels stay legible. The system favors compact, confident CTAs rather than oversized blocks.
- **Cards:** Use `card` for primary content panels and `card-muted` for softer promotional or informational containers. Cards should remain white or near-white with thin borders and only light shadow, never heavy floating elevation.
- **Inputs:** Inputs should use `input` with a white background, clear border, and medium body typography. Keep placeholder text understated and maintain consistent internal padding so text fields align cleanly with buttons.
- **Chips and badges:** Use `chip` for category labels and section pills, and `badge-accent` for attention states like “NEW” or “COMING SOON.” Chips should be small, highly rounded, and visually quiet unless they are meant to draw attention.
- **Callouts:** Use `callout` for promotional bars or benefit highlights. These should feel like anchored content rather than alerts, with strong contrast and comfortable padding.
- **Navigation:** Top navigation should use the primary color on a white or dark surface depending on context, with simple text links and restrained dropdown indicators. Keep it lightweight and avoid heavy borders.
- **Lists and feature blocks:** Feature tiles should remain compact, with simple iconography, short labels, and concise supporting copy. Use border separation rather than colorful backgrounds to maintain clarity.

## Do's and Don'ts
- Do use serif headlines for the main narrative moments and sans-serif for all utility and interface copy.
- Do keep backgrounds bright, borders soft, and shadows subtle to preserve the calm health-tech feel.
- Do use rounded pills for buttons, chips, and badges to match the friendly brand shape language.
- Do keep accent colors sparse and purposeful, especially the pink tertiary and amber warm accent.
- Don't introduce harsh blacks, neon hues, or saturated gradients that would overpower the serene palette.
- Don't use heavy drop shadows or glassmorphism; depth should feel modest and grounded.
- Don't set body text too small or too tight; readability is central to the brand.
- Don't make cards or forms overly dense; whitespace is part of the identity.