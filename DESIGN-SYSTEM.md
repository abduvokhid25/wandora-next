Ventura Project: Official Design System & UI Guidelines
This document defines the strict visual and structural rules for the Ventura travel agency platform layout to maintain a premium, cohesive, and modern Horizon Elite aesthetic. All new components and SCSS styles must strictly follow these tokens.

1. Design Tokens (Global Variables)
All global configurations must be defined in the main SCSS variables file (_variables.scss).

A. Typography
Font Family: Plus Jakarta Sans, sans-serif (Clean, modern geometric sans).

Heading 1 (Hero Title): font-size: 3.5rem (56px); font-weight: 800 (ExtraBold); line-height: 1.2;

Heading 2 (Section Title): font-size: 2.25rem (36px); font-weight: 700 (Bold); tracking: -0.02em;

Heading 3 (Card Title): font-size: 1.25rem (20px); font-weight: 600 (SemiBold);

Body Text (Paragraphs): font-size: 1rem (16px); font-weight: 400 (Regular); line-height: 1.6;

B. Color Palette
$bg-main (App Background): #F8FAFC (Slate 50) — Strictly enforced to create depth against white cards. Never use pure #FFFFFF for the page background.

$bg-card (Component Background): #FFFFFF (Pure White) — Used for cards, navbars, and interactive surfaces to float over the main background.

$text-dark (Primary Text): #0F172A (Slate 900) — Deep sophisticated dark slate for all headers and bold text.

$text-muted (Secondary Text): #64748B (Slate 500) — Muted gray for subtitles, descriptions, and labels.

$color-accent (Action/CTA): #EA580C (Orange 600) — Warm golden-orange for energetic primary buttons, highlights, and micro-interactions.

C. Layout & Elevation
$radius-premium (Main Radius): 16px (rounded-2xl in Tailwind) — Applied to all main cards, image wrappers, and container blocks.

$radius-control (UI Elements): 8px (rounded-lg) or Full pill (rounded-full) — For inputs, tags, badges, and buttons.

$shadow-ambient (Soft Shadows): box-shadow: 0 4px 30px rgba(15, 23, 42, 0.02); — Ultra-subtle atmospheric shadows. Deep dark or heavy black shadows are strictly prohibited.

$border-delicate (Dividers): 1px solid #E2E8F0 (Slate 200) — Avoid thick, high-contrast borders. Outlines on cards should be completely removed, relying on shadows instead.

2. Layout & Spacing Rules
A. Generous Whitespace (The "Breathing" Principle)
Every section (Hero, Popular Tours, Guides, Testimonials) must have clear separation.

Section Padding: Vertical padding must be a minimum of 5rem (80px) to 8rem (128px) (py-20 to py-32).

Grid Gaps: Elements within lists or grids must maintain a strict gap of 1.5rem (24px) to 2rem (32px).

Card Internal Padding: All interactive cards must have an internal padding of 1.5rem (24px) to prevent content crowding.

B. Asymmetric Bento Grid Rule
Standard 3x3 linear grids are replaced with a dynamic, modern Bento Grid layout for featured collection sections (e.g., Explore Top Destinations).

The layout must feature a high-priority "Hero Card" (e.g., Istanbul) that spans more vertical space (grid-row: span 2) or horizontal space (grid-column: span 2) compared to secondary grid elements.

3. Micro-Interactions & Transitions
Smooth Feel: All hover and focus states must use standard premium timing curves: transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

Card Hover State: When a user hovers over any functional card (Tours, Guides, Events):

The card should gently float upward: transform: translateY(-4px);

The ambient shadow should subtly deepen: box-shadow: 0 10px 40px rgba(15, 23, 42, 0.06);

If the card contains a background image, the image should slightly scale up (scale(1.05)) within its hidden overflow container.