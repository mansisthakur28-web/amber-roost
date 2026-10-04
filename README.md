# The Amber Roost — Artisan Cafe & Sourdough Kitchen

A production-grade, editorial website for **The Amber Roost**, a boutique specialty coffee roastery and sourdough bakery in Arera Colony, Bhopal, Madhya Pradesh, India.

Built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

---

## Features

- **Editorial Boutique Aesthetic**: Led by typography, generous whitespace, warm natural tones, and real cafe photography rather than generic SaaS cards.
- **Interactive 3D Menu Book**: Turn through actual pages with smooth 3D perspective, spine depth, keyboard arrow navigation, touch swipe support, and an accessible complete list view switch.
- **Direct WhatsApp Ordering**: One-click ordering for signature coffees and dishes with pre-filled item names, prices, and customized details.
- **Table Reservation Enquiry**: Simple table booking system with seating preference (Garden Verandah, Indoor AC, Library Nook) generating pre-formatted WhatsApp messages.
- **High-Resolution Photography Gallery**: Masonry grid with category filter pills and interactive fullscreen lightbox supporting keyboard navigation (ESC, ArrowLeft, ArrowRight).
- **Mobile-First UX**: Responsive from 360px phones up to 4K displays with sticky mobile bottom quick action bar (Menu, Call, Directions, WhatsApp).
- **Technical & Local SEO**: Dynamic `sitemap.xml`, `robots.txt`, OpenGraph metadata, and Schema.org `CafeOrCoffeeShop` JSON-LD structured data.
- **Accessibility & Performance**: Semantic HTML5 tags, visible focus states, ARIA dialogs, alt attributes, and zero unnecessary visual bloat.

---

## Quick Start & Setup

### 1. Requirements
- Node.js `18.18+` or `20+` (tested on Node v24)
- npm or yarn or pnpm

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

### 5. Deployment to Vercel
Push this repository to GitHub or GitLab, connect it to [Vercel](https://vercel.com), and click **Deploy**. Next.js will automatically detect settings and optimize assets.

---

## Centralized Configuration & Customization Guide

All cafe branding, contact details, menu items, and gallery photography are managed in clean, centralized TypeScript files under `src/data/`. **You never need to search through dozens of component files to change business info.**

### 6. Where Cafe Information is Stored
File: [`src/data/cafe.ts`](file:///d:/CAFE/src/data/cafe.ts)
Contains:
- Cafe name, tagline, and story paragraphs
- Phone number and display phone
- WhatsApp number
- Email address
- Street address, area, city, state, postal code, and landmarks
- Geo coordinates (latitude, longitude)
- Google Maps location, directions, and embed URLs
- Operating hours for weekdays and weekends
- Core attributes and amenities

### 7. Where Menu Information is Stored
File: [`src/data/menu.ts`](file:///d:/CAFE/src/data/menu.ts)
Contains:
- All categories (`hot-coffee`, `cold-brews`, `artisanal-teas`, `sourdough-toasties`, `pasta-bowls`, `desserts-bakes`)
- Individual items with name, description, price in INR (₹), dietary tags (`isVegetarian`, `isVegan`, `isChefSpecial`), and optional image
- `menuBookPages`: The 8-page book sequence for the interactive digital menu

### 8. Where Gallery Images are Stored
File: [`src/data/gallery.ts`](file:///d:/CAFE/src/data/gallery.ts)
Contains:
- Image URLs, aspect ratios (`portrait`, `landscape`, `square`), captions, and category tags (`interior`, `coffee`, `food`, `atmosphere`).

---

## How-To Guides

### 9. How to Change WhatsApp Number
Open [`src/data/cafe.ts`](file:///d:/CAFE/src/data/cafe.ts):
```typescript
whatsapp: "919826012345", // Country code without '+' or special symbols
displayWhatsapp: "+91 98260 12345",
```
This automatically updates every WhatsApp link, floating chat button, table booking generator, and item order button across the entire site.

### 10. How to Change Google Maps URL
Open [`src/data/cafe.ts`](file:///d:/CAFE/src/data/cafe.ts):
```typescript
googleMaps: {
  locationUrl: "https://maps.google.com/?q=YOUR_CAFE_QUERY",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=YOUR_DESTINATION",
  embedUrl: "https://www.google.com/maps/embed?pb=YOUR_EMBED_URL",
}
```

### 11. How to Change Instagram / Facebook Links
Open [`src/data/cafe.ts`](file:///d:/CAFE/src/data/cafe.ts):
```typescript
social: {
  instagramUrl: "https://instagram.com/yourhandle",
  instagramHandle: "@yourhandle",
  facebookUrl: "https://facebook.com/yourcafe",
}
```

### 12. How to Add or Edit Menu Items
Open [`src/data/menu.ts`](file:///d:/CAFE/src/data/menu.ts) and add your item into the appropriate category array:
```typescript
{
  id: "iced-cascara-fizz",
  name: "Cascara Sparkling Soda",
  description: "Sun-dried coffee cherry husk tea infused with cold-pressed ginger and mineral soda.",
  price: 210,
  category: "cold-brews",
  isVegetarian: true,
  isVegan: true,
  isChefSpecial: true,
  image: "https://images.unsplash.com/your-image",
  tags: ["House Special"],
}
```

### 13. How to Add Images to the Gallery
Open [`src/data/gallery.ts`](file:///d:/CAFE/src/data/gallery.ts) and add an entry:
```typescript
{
  id: "gal-13",
  src: "https://images.unsplash.com/your-photo",
  alt: "Barista pouring latte art on the outdoor verandah",
  caption: "Morning service on the teak verandah.",
  category: "coffee", // 'interior' | 'coffee' | 'food' | 'atmosphere'
  aspect: "landscape", // 'portrait' | 'landscape' | 'square'
}
```

### 14. How to Configure Environment Variables
Create a `.env.local` file in the root if you add external services:
```env
NEXT_PUBLIC_SITE_URL=https://amberroostcafe.in
```

---

## Project Structure

```
d:/CAFE/
├── src/
│   ├── app/
│   │   ├── about/page.tsx         # Our Story & Roasting Craft
│   │   ├── contact/page.tsx       # Address, Map & Direct Enquiries
│   │   ├── gallery/page.tsx       # Photo Chronicles & Lightbox
│   │   ├── menu/page.tsx          # Digital Interactive Menu Book
│   │   ├── reservations/page.tsx  # Table Bookings & Seating Guide
│   │   ├── globals.css            # Cafe palette, 3D book perspective
│   │   ├── icon.svg               # Branded SVG favicon
│   │   ├── layout.tsx             # Root Layout with JSON-LD Schema
│   │   ├── not-found.tsx          # Branded 404 page
│   │   ├── page.tsx               # Homepage
│   │   ├── robots.ts              # Technical SEO robots
│   │   └── sitemap.ts             # Dynamic sitemap generator
│   ├── components/
│   │   ├── contact/               # Contact Form with WhatsApp/Mailto
│   │   ├── gallery/               # Gallery Grid & Fullscreen Lightbox
│   │   ├── home/                  # Editorial Hero, Story, Signatures, Vibe
│   │   ├── layout/                # Header, Footer, MobileBar, WhatsApp
│   │   ├── menu/                  # 3D Menu Book & Item Detail Modal
│   │   └── reservations/          # Table Booking Form
│   ├── data/
│   │   ├── cafe.ts                # Centralized cafe config
│   │   ├── gallery.ts             # Gallery photography archive
│   │   └── menu.ts                # Menu categories & 8-page book data
│   └── lib/
│       ├── utils.ts               # INR formatting & classnames
│       └── whatsapp.ts            # WhatsApp URL generators
├── next.config.mjs                # Next.js image domain configuration
├── tailwind.config.ts             # Custom cafe colors & typography
├── tsconfig.json                  # TypeScript config
└── package.json
```
