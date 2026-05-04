# Nutrique E-commerce MVP Implementation Plan

This plan outlines the architecture and implementation steps to build the Nutrique production-grade MVP, aligned with your specified "Zero-Cost" stack and premium aesthetic requirements.

## User Review Required

> [!IMPORTANT]
> - Next.js `output: 'export'` restricts some dynamic server features (like Next.js API routes that depend on dynamic requests). This means we'll handle backend logic like payment verification entirely on the Cloudflare Worker, which fits your requirements.
> - For Supabase Auth with Google OAuth in a statically exported Next.js app, we will use the Supabase PKCE flow primarily on the client-side.
> - Do you have the Cloudinary/Unsplash image URLs ready, or should I generate premium placeholder images using my image generation tools for the initial MVP?
> - Is it acceptable to use `lucide-react` for premium, lightweight SVG icons, and `framer-motion` for the required micro-animations and dynamic feel?

## Proposed Architecture & Components

### 1. Setup & Configuration
- **Framework**: Next.js 14+ (App Router) initialized in the current directory.
- **Styling**: Tailwind CSS with custom configuration for your brand colors (`#064E3B` Forest Green, `#FDFCF0` Warm Cream, `#D4AF37` Antique Gold) and typography (Playfair Display, Inter).
- **State Management**: Zustand for the shopping cart.
- **Next Config**: Set `output: 'export'` and `images: { unoptimized: true }`.

### 2. Database Schema (Supabase)
#### [NEW] `supabase/schema.sql`
- `profiles` table (linked to `auth.users`).
- `products` table (id, name, description, weight, price_paise, images array, stock_status).
- `orders` table (id, user_id, razorpay_order_id, status, amount, items).
- RLS policies to ensure users can only see their own orders.

### 3. Serverless Backend (Cloudflare Worker)
#### [NEW] `worker/wrangler.toml`
- Configuration for the Cloudflare Worker.
#### [NEW] `worker/src/index.ts`
- Routes for `POST /create-order` and `POST /webhook-handler` utilizing Razorpay Node SDK (or raw `fetch` to Razorpay API to keep worker lightweight) and Supabase client.

### 4. Frontend Modules
#### [NEW] `src/lib/supabase.ts`
- Supabase client initialization.
#### [NEW] `src/store/useCartStore.ts`
- Zustand store with persistence for the shopping cart.
#### [NEW] `src/app/layout.tsx` & `src/app/page.tsx`
- Root layout with font configuration and Navbar/Footer components.
- Landing page with Hero section, showcasing the "Health-conscious luxury" aesthetic.
#### [NEW] `src/app/shop/page.tsx`
- Product catalog page, fetching products dynamically from Supabase (using client-side fetching to be compatible with static export).
#### [NEW] `src/app/dashboard/page.tsx`
- Protected user dashboard showing order history.
#### [NEW] `src/components/RazorpayCheckout.tsx`
- Component to inject the Razorpay checkout script and handle the payment flow UI.

### 5. Documentation
#### [NEW] `README.md`
- Detailed instructions for setting up the environment variables, running the Supabase SQL, deploying the Cloudflare Worker, and linking the GitHub Student Pack custom domain to Cloudflare Pages.

## Verification Plan

### Automated/Manual Testing
- Create a test user via Google OAuth and ensure redirection works.
- Add items to the cart, verifying `localStorage` persistence.
- Initiate a test Razorpay checkout to confirm the worker correctly returns a Razorpay Order ID.
- Check Lighthouse scores to ensure SEO and performance metrics are high.
