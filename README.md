# 🇪🇹 EthioMarket — Authentic Ethiopian Products

An e-commerce storefront for authentic Ethiopian goods — coffee, spices, traditional clothing, handicrafts, and more. Built in two versions for comparison.

![HTML](https://img.shields.io/badge/HTML-Static-orange) ![React](https://img.shields.io/badge/React-Vite-blue) ![License](https://img.shields.io/badge/License-MIT-green)

---

## Live Preview

🌐 **[ethiomarket.store](https://ethiomarket.store)**

---

## What's Inside

This repo contains **two versions** of the same e-commerce site:

### 1. Static Site (HTML/CSS/JS)
A lightweight, multi-page site with zero dependencies.

```
├── index.html        # Homepage
├── shop.html         # Shop with filters & sorting
├── product.html      # Product detail page
├── about.html        # About / Our Story
├── blog.html         # Blog articles
├── cart.html         # Shopping cart
├── checkout.html     # Checkout flow
├── css/styles.css    # Full design system
└── js/main.js        # Interactivity
```

### 2. React App (Vite)
A single-page application with client-side routing.

```
ethiomarket-react/
├── src/
│   ├── components/   # Header, Footer, Newsletter, ProductCard, Logo
│   ├── pages/        # Home, Shop, ProductDetail, About, Blog, Cart, Checkout
│   ├── data/         # Product data
│   └── styles/       # Global CSS design system
├── index.html
└── package.json
```

---

## Pages

| Page | Description |
|------|-------------|
| **Home** | Hero banner, 6 category cards, best sellers, trust bar, newsletter |
| **Shop** | Sidebar filters (category, price, rating), sort toolbar, 12-product grid, pagination |
| **Product** | Image gallery with thumbnails, size/quantity selectors, tabbed info (description, origin, shipping, reviews) |
| **About** | Brand story, mission, 3 value cards, founder section, company timeline |
| **Blog** | 4 article cards, sidebar with popular posts & categories |
| **Cart** | Line items with quantity controls, promo code input, order summary |
| **Checkout** | Contact info, shipping address, delivery options, payment methods (Card/PayPal/Chapa) |

---

## Design System

- **Colors:** Ethiopian flag-inspired — Green `#007A3D`, Gold `#F2C94C`, Red `#DA121A`
- **Background:** Warm beige `#F5EDE3`
- **Fonts:** Poppins (headings) + Inter (body)
- **Responsive:** Breakpoints at 1024px, 768px, 480px

---

## Getting Started

### Static Site
Just open `index.html` in a browser. No build step needed.

### React App
```bash
cd ethiomarket-react
npm install
npm run dev
```
Opens at `http://localhost:5173`

---

## Tech Stack

| | Static | React |
|---|---|---|
| **Framework** | None | React 19 + Vite |
| **Routing** | Multi-page HTML | react-router-dom |
| **Styling** | Single CSS file | Same CSS, imported globally |
| **Build** | None | `npm run build` → `dist/` |

---

## Author

Built by **Dawit** — [github.com/Helloworldceo](https://github.com/Helloworldceo)