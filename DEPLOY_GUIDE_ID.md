# Panduan deploy Kigumi Custom Studio (Indonesia)

Paket ini adalah source code, belum menjadi link website.

## Untuk menjalankan di komputer
1. Unduh dan ekstrak ZIP.
2. Install Node.js LTS dari situs resminya.
3. Buka folder proyek menggunakan terminal/Command Prompt.
4. Jalankan `npm install`.
5. Salin `.env.example` menjadi `.env.local`.
6. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari Supabase Settings > API.
7. Jalankan `npm run dev` dan buka `http://localhost:3000`.

## Deploy menggunakan Vercel
1. Upload source project ke GitHub repository.
2. Login Vercel dan import repository tersebut.
3. Tambahkan dua environment variables dari `.env.local`.
4. Deploy. Vercel memberi URL gratis berbentuk `nama-proyek.vercel.app`.

Jangan pernah mengunggah `.env.local` atau service-role key ke GitHub.
