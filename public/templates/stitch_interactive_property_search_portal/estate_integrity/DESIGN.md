---
name: Estate Integrity
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf3'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d5e3fc'
  on-surface: '#0d1c2e'
  on-surface-variant: '#45464d'
  inverse-surface: '#233144'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#191c1e'
  on-tertiary-container: '#818486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f8f9ff'
  on-background: '#0d1c2e'
  surface-variant: '#d5e3fc'
typography:
  headline-xl:
    fontFamily: manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style

This design system is built for a high-stakes real estate environment where trust, stability, and premium service are paramount. The brand personality is authoritative yet approachable, positioning itself as a knowledgeable partner in property investment and home ownership. 

The design style follows a **Corporate / Modern** aesthetic with a strong emphasis on **Minimalism**. It utilizes generous whitespace to reduce cognitive load and allow high-quality property imagery to serve as the focal point. The interface avoids unnecessary ornamentation, relying instead on precise typography, subtle depth, and a structured layout to communicate value and institutional-grade reliability.

## Colors

The palette is anchored by **Deep Navy (#0F172A)**, used for primary branding and headers to establish immediate trust and professional gravity. **Emerald Green (#10B981)** serves as the primary action and accent color, symbolizing growth, prosperity, and the physical "real estate" landscape. 

A sophisticated range of **Slate Grays** provides the foundation for text and UI borders, ensuring high legibility without the harshness of pure black. The background is predominantly **off-white/slate-50**, creating a "clean room" feel that highlights content. Success states use a deeper forest green, while warning states utilize a muted amber to maintain the calm, professional temperament of the platform.

## Typography

This design system utilizes a dual-font strategy to balance character with utility. **Manrope** is used for headlines to provide a modern, slightly geometric warmth that feels premium and balanced. Its open apertures ensure clarity at large sizes.

**Inter** is employed for all body copy, inputs, and UI labels. It is selected for its exceptional legibility and neutral, systematic character, which conveys a sense of data-driven accuracy. Tracking is slightly tightened for large headlines to add a "designed" feel, while body copy maintains standard spacing for maximum readability during long-form reading of property descriptions or legal terms.

## Layout & Spacing

The design system utilizes a **Fixed Grid** model for desktop, centered within a maximum container width of 1280px. A 12-column grid provides the structural integrity needed for complex property listings and dashboards. 

Spacing is based on an 8px linear scale to ensure mathematical harmony across the UI. Generous padding within cards and wide margins between sections are used to create the "premium" feel requested. Property cards and detail sections should use ample white space to prevent the interface from feeling cluttered, emphasizing a "quality over quantity" approach to listing presentation.

## Elevation & Depth

Visual hierarchy is established through **Ambient Shadows** and **Tonal Layers**. Shadows are intentionally subtle—using a very low opacity of the Deep Navy color (e.g., `rgba(15, 23, 42, 0.08)`) rather than pure black to keep the UI looking clean.

Depth levels:
1.  **Level 0 (Base):** Slate-50 background.
2.  **Level 1 (Cards/Surface):** White background with a 1px Slate-200 border or a very soft, large-radius shadow.
3.  **Level 2 (Active/Hover):** Enhanced shadow to indicate interactability.
4.  **Level 3 (Modals/Overlays):** Distinct elevation with a backdrop blur (12px) to maintain context while focusing the user's attention.

## Shapes

The shape language uses **Rounded** corners to soften the professional tone and make the platform feel more accessible and "friendly." A standard radius of 8px (0.5rem) is applied to buttons, input fields, and small components. 

Larger containers, such as property cards and feature blocks, utilize a 16px (1rem) radius. This differentiation creates a nested visual logic where larger structural elements feel more organic, while interactive elements feel precise and tactile.

## Components

-   **Buttons:** Primary buttons use a solid Emerald Green with white text; secondary buttons use a Ghost style with a Deep Navy border and text.
-   **Cards:** Property cards feature a full-bleed image at the top with a 16px radius, followed by a content area with generous 24px internal padding.
-   **Input Fields:** Use a 1px Slate-300 border that transitions to a 2px Emerald Green border on focus. Labels are positioned above the field in **label-sm**.
-   **Chips:** Utilized for property features (e.g., "3 Bed," "Pool"). These should have a light Slate-100 background and Deep Navy text to remain secondary to primary actions.
-   **Status Badges:** "For Sale" or "Under Contract" badges use the primary Navy or Emerald Green with high contrast to ensure immediate visibility on property thumbnails.
-   **Property Metrics:** A specialized component using large **headline-md** figures and **label-sm** descriptors for quick scanning of price, square footage, and year built.