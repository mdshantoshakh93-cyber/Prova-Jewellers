# Aurelle jewellery store
Next.js, React, TypeScript, Tailwind, Lucide.

## Run
Needs Node.js 20+. `npm install`, then `npm run dev` and open http://localhost:3000.
Production: `npm run build && npm start`. Deploys to Vercel as is.

## Folders
app/ pages, components/ reusable UI, data/products.ts store settings, products, categories and reviews.

## Before launch
- Set name, currency, WhatsApp number (country code, digits only) and email in data/products.ts. The name also appears in app/layout.tsx and the About page.
- Replace the Unsplash links with your own product photos (files go in public/). The links are unverified, and each product's second image is a shared placeholder.
- Replace sample reviews, demo prices and product claims.
- Add a payment provider, server-side order storage, a newsletter service, and privacy, returns and shipping pages.
- Cart and wishlist are saved in the visitor's browser.
