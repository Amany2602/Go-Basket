# Go Basket — Local Quick-Commerce & Delivery Platform

<p align="left">
  <strong>Full-Stack E-Commerce Storefront · Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Nodemailer · WhatsApp Order Routing</strong>
</p>

**Go Basket** is a production-oriented single-store quick-commerce web application built for everyday grocery, fast food, bakery, snack, beverage, household essential, and regulated beverage ordering in **Janakpur, Madhesh Pradesh, Nepal**.

Designed around fast product discovery, low-friction WhatsApp order placement, optional live GPS pin sharing, and automated vendor email dispatch, the project demonstrates end-to-end product engineering — from modular storefront architecture and pricing/variant modeling to server-side email APIs, input sanitization, responsive UI polish, and accessibility compliance.

---

## Key Engineering & Product Highlights

- **Config-Driven Storefront Architecture**: Store metadata, delivery zones, regulatory compliance gates, promotional banners, and contact channels live cleanly in `src/config/business.ts`, decoupled from UI presentation components.
- **Structured Multi-Variant Catalog & Nepal MRP Pricing**: Typed catalog (`src/data/products.ts`, `src/data/categories.ts`) supporting pack-size variants (e.g. `500 ml` / `1 L`, `2 kg` / `5 kg`), strikethrough MRP anchoring, stock badges, and pre-rendered static product/category routes (`generateStaticParams`).
- **Dual-Channel Checkout Dispatch (WhatsApp + Email)**:
  - **Serverless Email Notification (`POST /api/orders/notify`)**: Node.js runtime API route powered by **Nodemailer** supporting both **Gmail App Passwords** and generic **SMTP** servers (`SMTP_HOST` / `SMTP_PORT`), rendering an itemized HTML vendor invoice with product links, totals, and map coordinates.
  - **Structured WhatsApp Order Receipt (`src/lib/whatsapp.ts`)**: Generates URL-encoded order summaries with auto-generated Order ID, itemized SKU quantities, unit pricing, and clickable Google Maps delivery coordinates.
- **Browser Geolocation Capture**: Checkout integrates one-tap `navigator.geolocation` lookup (`CheckoutView.tsx`) to attach exact GPS latitude/longitude links alongside manual Janakpur area zone selection and delivery landmarks.
- **Input Sanitization & Honeypot Abuse Guard**: Dedicated `src/lib/sanitize.ts` cleans form fields, notes, and geographic coordinates on both client and server while filtering automated honeypot submissions.
- **Compliance-Gated Regulated Catalog**: Built-in `compliance.liquorSalesApproved` feature switch isolates `21+` beverage previews from basket addition and checkout until retail licensing and age verification are activated.
- **Interactive Animated Hero & Accessible Responsive UI**:
  - Background-free transparent PNG product cutouts orbiting directly over the emerald-to-mint hero gradient (`HeroProductShowcase.tsx`), gated safely behind `prefers-reduced-motion`.
  - Keyboard-accessible controls, `:focus-visible` focus rings, slide-over `BasketDrawer`, sticky mobile cart summary bar, and responsive layout tested from `320px` mobile viewports to `1440px+` desktop.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `16.4.6` (App Router, Turbopack, SSG + API Routes) |
| **UI Library** | React `19.3.0`, TypeScript `5` |
| **Styling & Typography** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `Plus Jakarta Sans`, `Playfair Display`, `lucide-react` |
| **Order Notifications** | Nodemailer `10.6.1` (Gmail / Custom SMTP) + WhatsApp Deep Links |
| **Code Quality** | ESLint `9` (`eslint-config-next`), TypeScript strict type-checking |
| **Deployment Target** | Vercel |

---

## Project Architecture

```text
Go-Basket/
├── public/
│   └── images/
│       ├── categories/          # Category showcase cards
│       ├── hero-products/       # Transparent-background PNG cutouts for animated hero stage
│       └── products/            # Studio product imagery across all 7 categories
├── src/
│   ├── app/
│   │   ├── api/orders/notify/   # Node.js serverless handler (Nodemailer HTML order email dispatch)
│   │   ├── categories/[slug]/   # Dynamic SSG category pages
│   │   ├── products/[id]/       # Dynamic SSG product detail views with variant selection
│   │   ├── checkout/            # Multi-step delivery form, GPS pin capture & dual dispatch
│   │   ├── shop/                # Searchable, filterable full store explorer
│   │   ├── globals.css          # Design tokens, focus rules & reduced-motion animations
│   │   ├── layout.tsx           # Root shell with BasketContext provider, header, footer & toasts
│   │   └── page.tsx             # Landing storefront composed of modular home sections
│   ├── components/
│   │   ├── cart/                # Persistent BasketDrawer & MobileBasketBar
│   │   ├── checkout/            # CheckoutView with zone selection, geolocation & order summary
│   │   ├── home/                # HeroSection, HeroProductShowcase, PopularCategories, BestSellers, Promo banners
│   │   ├── layout/              # Responsive sticky Header & Footer
│   │   ├── products/            # ProductCard, ProductDetailView, ProductImage, CatalogExplorer
│   │   └── ui/                  # Brand Logo & ToastContainer
│   ├── config/
│   │   └── business.ts          # Brand config, Janakpur delivery zones, compliance toggles & promo data
│   ├── context/
│   │   └── BasketContext.tsx    # Cart state management persisted via localStorage
│   ├── data/
│   │   ├── categories.ts        # Category metadata & pastel card theming
│   │   ├── i18n.ts              # Localization copy dictionary (en / ne / mai)
│   │   └── products.ts          # Full product catalog, pricing, pack variants & section selectors
│   ├── lib/
│   │   ├── emailTemplate.ts     # Server-side HTML vendor order invoice template
│   │   ├── format.ts            # Consistent NPR currency formatting helpers
│   │   ├── sanitize.ts          # Server & client input sanitization and coordinate validation
│   │   └── whatsapp.ts          # Structured WhatsApp order payload formatter
│   └── types/
│       └── index.ts             # Shared TypeScript domain interfaces
├── .env.example                 # Required environment variable schema (SMTP / Gmail / Site URL)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Local Development Setup

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Amany2602/Go-Basket.git
cd Go-Basket
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and configure your email credentials so `POST /api/orders/notify` sends vendor notifications automatically:

```bash
cp .env.example .env.local
```

```env
# Option 1 (Gmail App Password)
GMAIL_USER=gobasketn@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password

# Option 2 (Custom SMTP — overrides Gmail when SMTP_HOST, SMTP_USER & SMTP_PASS are all set)
SMTP_HOST=
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=

# Sender / Recipient & Canonical URL for Email Product Links
ORDER_FROM_EMAIL=gobasketn@gmail.com
VENDOR_EMAIL=gobasketn@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Note:** Even if SMTP credentials are omitted locally, WhatsApp order routing (`wa.me`) remains fully functional in the checkout flow.

### 3. Run Development Server & Quality Checks

```bash
# Start local development server
npm run dev

# Run ESLint, TypeScript type-check & production build
npm run lint
npx tsc --noEmit
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel

1. Push your repository changes to GitHub (`main` branch).
2. Import **`Amany2602/Go-Basket`** into [Vercel](https://vercel.com/new).
3. Under **Environment Variables**, add `GMAIL_USER`, `GMAIL_APP_PASSWORD` (or `SMTP_*`), `VENDOR_EMAIL`, `ORDER_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` (`https://<your-domain>.vercel.app`).
4. Click **Deploy** — Next.js App Router SSG pages and the `/api/orders/notify` serverless route build out of the box with zero extra configuration.
