# Kigumi Custom Studio Online — starter

Next.js + Supabase starter for a tote bag customization storefront/admin.

## Included
- Customer catalog, multiple artwork layers (drag, resize, rotate), quantity and basic estimate
- Admin email/password sign-in via Supabase Auth
- Upload product and DTF images to configured buckets
- Insert customer orders and preview PNG into Supabase

## Important limitations / safety
This is an early starter, not a production-ready e-commerce system. It has not been built/tested in your project environment. Price calculations are client-side and must be validated server-side before production; customer insert policies are broad; preview upload needs size/type/spam controls. Admin catalog listing and orders are not yet fully developed. Admin table policies and Storage policies must be reviewed before launch. Do not use service-role keys in browser or commit secrets.

## Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase Project URL and anon/public key (from Supabase Project Settings -> API).
4. Run `npm run dev`, then visit http://localhost:3000.
5. Deploy to Vercel; set the same environment variables.

## Supabase prerequisites
- Existing tables `products`, `dtf_designs`, `orders` and admin checker `public.is_kigumi_admin()` are expected from the earlier setup.
- Storage buckets `product-images`, `dtf-artwork`, and `order-previews` are expected.
- Admin account needs to be registered in `app_admins`.
- Ensure policies match the intended admin/customer access before use.
