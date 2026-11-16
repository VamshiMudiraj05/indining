# InDining & Co. — Corporate & Institutional Dining Website

> **Where Memories Begin.**  
> A complete, premium, production-quality corporate website for **InDining & Co.** — food services, hospitality, and institutional cafeteria management.

---

## 1. Project Overview

InDining & Co. provides turnkey cafeteria management, bespoke corporate food services, and institutional dining solutions for IT parks, corporate headquarters, and higher education campuses across India.

This project is built to the highest editorial and technical standards, drawing visual inspiration from luxury hospitality and editorial publications:
- **Rich Dark Chocolate Canvas** (`#2B1B14`)
- **Warm Honey Amber Accents** (`#F5A800`)
- **Deep Crimson & Terracotta Accents** (`#CF1010`, `#CD3905`)
- **Raised & Card Surfaces** (`#142115`, `#141414`, `#35221A`)
- **Delta-Season Editorial Typography** (`Cormorant Garamond` serif display paired with `Plus Jakarta Sans`)
- **Original InDining & Co. Brand Logo** with preserved golden emblem, lettering, and tagline.

---

## 2. Page & Architecture Map

| Route | Page | Key Sections |
| :--- | :--- | :--- |
| `/` | **Home** | Editorial Hero, Brand Introduction, Company Overview, 7 Core Capabilities Preview, Corporate vs Educational Sector Showcase, Why Choose InDining & Co., Kitchen Ethics & Culinary Craft, Partnership CTA Banner, Embedded Institutional Inquiry Form |
| `/about` | **About Us** | Our Story, Institutional Positioning, Mission & Vision Cards, Core Values Grid (Culinary Integrity, Hospitality First, Uncompromising Hygiene, Digital Innovation), 3-Pillar Hospitality Methodology |
| `/services` | **Our Services** | Detailed editorial showcases of all 7 service capabilities: Cafeteria Management, Corporate Food Services, Institutional Dining Management, Food Court Management, Vendor & Brand Partnerships, Food Quality & Hygiene Management, Digital Dining Solutions |
| `/solutions` | **Our Solutions** | Deep-dive into two distinct institutional sectors: **Corporate Dining** (IT Parks, Corporate HQs, Business Campuses, Employee Cafeterias, Managed Spaces) & **Educational Dining** (Universities, Colleges, Campus Cafeterias, Student Food Courts, Institutional Dining Facilities) |
| `/partnerships` | **Partnerships** | Dedicated partner tracks for Food Brands, Restaurant Operators, Agricultural/Raw Material Vendors, Property Owners/Developers, and Educational Institutions with direct RFP workflow |
| `/contact` | **Contact** | Direct institutional desk contacts, regional operations hubs (South, West, North), and fully validated Consultation & RFP submission form |

---

## 3. Design System & Tokens (`DESIGN.md`)

All design decisions strictly adhere to `DESIGN.md`:

```css
/* Design Tokens */
--bg-main: #2B1B14;           /* Dark chocolate background */
--text-primary: #F8EAE0;      /* Warm cream */
--text-strong: #FCF3ED;       /* Ivory white */
--text-secondary: #EDD1BD;    /* Warm soft tan */
--text-muted: #E3C1AD;        /* Muted warm sand */
--accent-amber: #F5A800;      /* Warm honey amber */
--accent-crimson: #CF1010;    /* Crimson red */
--accent-terracotta: #CD3905; /* Burnt amber */
--surface-raised: #142115;    /* Raised organic dark surface */
--surface-card: #141414;      /* Obsidian card surface */
--border-chocolate: #35221A;  /* Chocolate-rim border */
```

---

## 4. Getting Started Locally

### Prerequisites
- Node.js `v18+` (Tested on `v24.18.0`)
- npm `v9+` (Tested on `v11.16.0`)

### Installation & Run
```bash
# Clone or navigate to the workspace
cd INDINING

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## 5. Production Build & Deployment

### Build Command
```bash
npm run build
```
This produces an optimized production bundle in the `dist/` folder:
- Minified CSS with Tailwind utility tree-shaking
- Chunked JavaScript with dynamic imports
- Static assets (images, brand logo)

### Preview Production Build
```bash
npm run preview
```

### Deploying to Production Platforms

#### Option A: Vercel
```bash
npx vercel
```
*Note: For single-page app routing with React Router, a `vercel.json` rewrites all requests to `index.html`:*
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

#### Option B: Netlify
Create a `public/_redirects` file with:
```
/*    /index.html   200
```
Then run:
```bash
npx netlify deploy --prod --dir=dist
```

#### Option C: Cloudflare Pages
1. Build command: `npm run build`
2. Build output directory: `dist`

---

## 6. Official Brand Assets

- **Brand Logo:** Located at `public/logo.png`.
- Preserved original 2158×729 resolution, transparent background, amber/gold emblem, fork insignia, "INDINING & CO." typography, and "WHERE MEMORIES BEGIN" tagline.

