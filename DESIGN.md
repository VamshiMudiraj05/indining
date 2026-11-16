# DESIGN SYSTEM SPECIFICATION — InDining & Co.

**Brand:** InDining & Co.  
**Tagline:** Where Memories Begin.  
**Industry:** Food Services, Hospitality and Institutional Cafeteria Management.  
**Reference Inspiration:** Delta Cafés (`deltacafes.com/en`) — Bürocratik Editorial Scrollytelling Standard.

---

## 1. Brand Essence & Visual Hierarchy

InDining & Co. provides managed dining experiences for corporate headquarters, IT business parks, and prestigious university campuses. The design projects:
- **Quiet Authority & Hospitality Excellence**: High-end institutional partner, not a casual consumer delivery app or fast-food chain.
- **Delta-Season Editorial Tone**: Massive editorial typography mixing classical serif with sweeping italic flourishes, warm roasted espresso canvases, and energetic Delta yellow/amber highlights.
- **Dynamic Viewport Atmosphere**: Background colors and ambient radial lighting subtly shift and morph as the user scrolls up or down through the narrative chapters.

---

## 2. Authentic Color Palette Matrix (Extracted from Delta Cafés)

| Token Name | Hex Code | Visual Application & Role |
| :--- | :--- | :--- |
| **Aged Oak Espresso Canvas** | `#2B1B14` / `#231B16` | Base canvas background (warm roasted espresso) |
| **Aged Dark Roasted Bean** | `#221611` | Secondary section background for narrative chapters |
| **Organic Dark Forest Green** | `#142115` | Sourcing, hygiene, and ethical craft section background |
| **Aged Oak Obsidian Card** | `#181818` / `#141414` | Card surface for elevated contrast and tactile depth |
| **Deep Roasted Bottom** | `#120A06` | Deepest foundation tone for marquee and contact footer |
| **Chocolate Hairline Borders** | `#35221A` | Delicate 1px structural framing line |
| **Olive Raised Border** | `#3B463C` | Raised border for organic sustainability sections |
| **Delta Yellow / Primary Accent** | `#FFD300` / `#F5A800` | Signature primary CTA button, active tabs, glowing dots |
| **Delta Bright Red** | `#E70025` | Sharp editorial tag flags (`.tag-flag-red`) and urgent focus |
| **Delta Deep Crimson** | `#9E0212` | Deep crimson secondary badge outlines |
| **Terracotta / Burnt Amber** | `#CD3905` | Warm sunset ambient lighting and gradients |
| **Ivory White (Creme 50)** | `#FCF3ED` | Headings, hero display titles, emphasized text |
| **Warm Cream (Creme 100)** | `#F8EAE0` | Primary body text |
| **Soft Tan (Creme 300)** | `#EDD1BD` | Secondary descriptions, subheaders, feature summaries |
| **Muted Sand (Creme 400)** | `#E3C1AD` | Meta captions, labels, tags, breadcrumbs, copyright |

---

## 3. Dynamic Scroll-Based Color Transition System

As the user scrolls **up or down** through the page, the fixed viewport gradient (`ViewportGradients.jsx`) detects the active narrative section and transitions both the background color and ambient radial lighting with a smooth 1-second ease curve:

```css
/* Scroll interpolation transition */
transition: background-color 1000ms cubic-bezier(0.16, 1, 0.3, 1),
            background-image 1000ms cubic-bezier(0.16, 1, 0.3, 1);
```

### Section Color Sequence:
1. **Hero Section:** `#2B1B14` with ambient Delta Yellow (`rgba(255, 211, 0, 0.12)`)
2. **Company Overview:** `#221611` with ambient Terracotta (`rgba(205, 57, 5, 0.14)`)
3. **The Dining Cycle:** `#142115` with ambient Gold (`rgba(255, 211, 0, 0.10)`)
4. **Core Services:** `#181818` with ambient Crimson (`rgba(231, 0, 37, 0.08)`)
5. **Solutions (Corporate & Educational):** `#231B16` with ambient Amber (`rgba(245, 168, 0, 0.10)`)
6. **Standards & Hygiene:** `#142115` with ambient Green (`rgba(41, 109, 16, 0.12)`)
7. **Contact & Footer:** `#120A06` with ambient Gold (`rgba(255, 211, 0, 0.08)`)

---

## 4. Typography System

- **Editorial Display (`delta-season`):**  
  *Source:* Authentic `delta-season-vf.woff2` variable font.  
  *Scale:* `clamp(48px, 6.5vw, 100px)`, line-height: `1.0 - 1.1`.  
  *Mixed Typography:* Pairing upright serif display with sweeping italic accents (`.mix-italic`).
- **Feature Headings & Badges (`trade-gothic`):**  
  *Source:* Authentic `trade-gothic-condenced.woff2` and `trade-gothic-bold-condenced.woff2`.  
  *Application:* Badges, category pills, kicker labels, navigation items, metrics, stat counters, buttons.  
  *Style:* Uppercase, `letter-spacing: 0.1em - 0.16em`.
- **Body & Interface (`Plus Jakarta Sans`):**  
  *Application:* Body paragraphs, form fields, footer links. Line-height: `1.6 - 1.7`.

