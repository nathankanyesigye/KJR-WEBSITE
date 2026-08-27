# Media workflow

For regular daily work uploads, store approved photos and short web-ready videos in Supabase Storage. When `NEXT_PUBLIC_SUPABASE_URL` is configured, the website reads both photos and videos from the public `images` and `videos` buckets. Local files remain as a development fallback.

## Supabase setup

1. In Supabase SQL Editor, run `supabase/quote_requests.sql`.
2. Confirm public `images` and `videos` buckets exist under Storage.
3. Upload the files from `public/images/` into the `images` bucket and the files from `public/videos/` into the `videos` bucket, keeping filenames unchanged.
4. Create `.env.local` from `.env.example`, replacing the project URL and service-role key with real values. Use the same project URL for both URL variables.
5. Restart the Next.js server after changing `.env.local`.

The service-role key is server-only and must never be exposed in browser code or committed.

For a small number of optimized photos, local files can live in `public/images/` and be referenced as `/images/filename.jpg`. Avoid committing large original videos to the repository. Export web video as MP4 (H.264), keep it compressed, and use a poster image so the page remains fast on mobile.

Before launch, replace the temporary Unsplash URLs in `app/page.tsx` with KJR-owned, approved media and update each title/category/alt description. Do not publish client logos, staff images, or customer cargo photos without permission.
