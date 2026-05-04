# Nutrique - Premium Dry-Fruits & Nuts

A production-grade E-commerce platform built with Next.js 14+, Supabase, and Cloudflare.

## Tech Stack
- **Frontend**: Next.js (App Router, Static Export)
- **Styling**: Tailwind CSS 4, Framer Motion
- **Database/Auth**: Supabase (PostgreSQL)
- **Payments**: Razorpay
- **Backend**: Cloudflare Workers

## Initial Setup

### 1. Supabase Configuration
- Create a new project on [Supabase](https://supabase.com).
- Run the SQL script found in `supabase/schema.sql` in the Supabase SQL Editor.
- Enable Google OAuth in **Authentication > Providers**.
- Note your `Project URL` and `Anon Key`.

### 2. Razorpay Configuration
- Create an account on [Razorpay](https://razorpay.com).
- Generate **Key ID** and **Key Secret** in Settings.
- Create a **Webhook** pointing to your Cloudflare Worker URL (`/webhook-handler`) with the `payment.captured` event.

### 3. Cloudflare Worker Deployment
- Navigate to the `worker` directory.
- Update `wrangler.toml` with your Supabase URL and Razorpay Key ID.
- Set secrets using Wrangler:
  ```bash
  wrangler secret put RAZORPAY_KEY_SECRET
  wrangler secret put RAZORPAY_WEBHOOK_SECRET
  wrangler secret put SUPABASE_SERVICE_ROLE_KEY
  ```
- Deploy the worker:
  ```bash
  wrangler deploy
  ```

### 4. Frontend Environment Variables
Create a `.env.local` in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 5. Static Export & Deployment
- Build the project:
  ```bash
  npm run build
  ```
- The static files will be in the `out` directory.
- Deploy to **Cloudflare Pages**:
  - Connect your GitHub repository.
  - Set Build Command: `npm run build`
  - Set Build Output Directory: `out`
  - Add your custom domain from the **GitHub Student Pack** in the Cloudflare Pages settings.

## Design System
- **Colors**: Deep Forest Green (`#064E3B`), Warm Cream (`#FDFCF0`), Antique Gold (`#D4AF37`)
- **Typography**: Playfair Display (Headings), Inter (Body)
