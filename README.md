# Pavan Hub Brands — Clothing E-Commerce Store

A Flipkart/Myntra-style clothing e-commerce website: customer store, admin panel,
cart & checkout, orders, and stock management. Built as a fast static app
(plain HTML/CSS/JS, no build step, no npm dependencies) so it deploys on
Vercel as-is.

> **Current mode: DEMO.** Data (products, cart, orders) is stored in the
> browser's `localStorage`, and payments are simulated — no real money moves
> and no real card details are collected. See [Going to production](#going-to-production)
> to connect a real database + Razorpay.

## Features

### Customer store
- Sticky header with search, wishlist & cart counters; category nav (Men / Women / Kids / Sale)
- Hero banner, category tiles, product grid with discount badges and ratings
- 20 seeded clothing products (name, brand, price/MRP, rating, sizes, colors, stock, photo)
- Filters: category, size, max price; sort by popularity / price / rating / discount; live search
- Product detail view with size + quantity selection, Add to Cart, Buy Now, wishlist
- Cart drawer with quantity controls and full price summary (MRP, discount, delivery, total)
- Free delivery above ₹999, otherwise ₹79
- Checkout form (name, phone, address, pincode) with COD / UPI / Card in demo mode
- Placing an order creates an order ID, decrements stock, and shows a success screen
- My Orders page with live order status

### Admin panel
- Login (demo): **username `admin` · password `admin123`** (also shown on the login screen)
- Dashboard stats: total products, total orders, revenue, low-stock count
- Product management: add, edit, delete products
- Stock management: +/−/+10 stock buttons, low-stock (≤ 5) highlighting and alert banner
- Order management: change status (Placed → Shipped → Delivered / Cancelled;
  cancelling restores stock)
- Reset demo data button

## Run locally

No install needed. Either open `index.html` in a browser, or serve it:

```bash
cd pavan-hub-brands   # this folder
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on Vercel

This is a static site — Vercel serves it with zero configuration
(`vercel.json` only adds security headers + clean URLs).

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repository.
3. Framework preset: **Other**. No build command, no output directory needed.
4. Deploy — you get a live `*.vercel.app` URL. Add a custom domain in
   Project Settings → Domains when ready.

Or from the CLI: `npx vercel --prod` inside this folder.

## Project structure

```
index.html     Page structure: store, checkout, orders, admin
styles.css     Flipkart/Myntra-inspired responsive design
app.js         All logic + seed products + localStorage "database"
vercel.json    Vercel config (headers, clean URLs)
.env.example   Production keys template (Razorpay, Postgres, admin auth)
```

## Going to production

The demo is deliberately honest about its limits: `localStorage` is per-browser
(each visitor sees their own data, and admin changes don't sync between
devices), and payments are simulated. To run a real store:

1. **Database** — Move products/orders/users to Postgres (Supabase, Neon, or
   Vercel Postgres). Put the connection string in `DATABASE_URL`. The data
   shapes in `app.js` (`products`, `orders`, `cart`) map directly to tables.
   Add a small backend (Vercel Serverless Functions in an `api/` folder, or a
   separate Node service) so stock is decremented server-side — never trust
   the browser for stock or prices.
2. **Payments (Razorpay)** — Create a Razorpay account, get keys from
   Dashboard → Settings → API Keys, and set `RAZORPAY_KEY_ID` /
   `RAZORPAY_KEY_SECRET` in Vercel env vars (see `.env.example`). Flow:
   server creates a Razorpay order → Razorpay Checkout opens for UPI/card →
   server verifies the payment signature → order is marked paid.
   Keep COD as an option if you want it.
3. **Real auth** — Replace the demo admin login with proper authentication
   (e.g. Supabase Auth / NextAuth) with hashed passwords and a session secret.
   Add customer accounts (OTP login is common in India) for order history
   across devices.
4. **Images** — Product photos currently load from Unsplash. For real
   products, upload photos to Cloudinary/S3/Supabase Storage and store URLs.
5. **Extras for a real launch** — order confirmation emails/SMS/WhatsApp,
   shipping partner integration (Shiprocket etc.), GST invoicing, returns
   flow, analytics, and a privacy/returns policy page.

## Notes

- Currency: INR (₹). Brand name "Pavan Hub Brands" is used throughout —
  rename in `index.html` (logo/title) and the header of `app.js` if needed.
- Demo data resets from Admin → "Reset demo data", or by clearing the
  `pavan_hub_brands_db_v1` key in browser localStorage.
