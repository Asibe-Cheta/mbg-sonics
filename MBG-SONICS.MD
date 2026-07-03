
This is a brand new, empty repository. Scaffold a complete Next.js 14 project from scratch (App Router, TypeScript, Tailwind CSS), including package.json, folder structure, and Supabase client setup. Do not assume any existing files.

Build the MBG Sonics distribution intake website. The domain is already purchased. The website has two purposes: first, a distribution intake funnel for MBG Sonics clients; second, introducing those clients to SoundBridge using a tracked referral link.

**Page 1: Homepage**

MBG Sonics branding throughout. Clear headline about music distribution services. A primary call-to-action button that says "Submit Your Music" leading to the intake form. A secondary section below introducing SoundBridge as a professional platform for audio creators, with a button linking to soundbridge.live/register?ref=mbgsonics.

**Page 2: Intake Form**

Fields: Artist name, track title, album or EP name (optional), genre, release date, ISRC code (optional), Spotify artist profile link (optional), cover art upload, audio file upload, client email address, client phone number, additional notes.

On submission, store all form data in Supabase, and upload the cover art and audio file to Supabase Storage. Show a confirmation page thanking the user and recommending they also create a free SoundBridge account, with a button linking to soundbridge.live/register?ref=mbgsonics.

**Page 3: Admin Dashboard (password protected)**

Login restricted to a single admin account, credentials read from environment variables, not hardcoded. Dashboard shows a list of all submissions with artist name, track title, submission date, and current status. Clicking a row opens full details, including download links for the audio file and cover art, and a status dropdown with options: New, In Progress, Sent to Symphonic, Complete.

**Supabase schema needed:**

Table `submissions`: id, artist_name, track_title, album_name, genre, release_date, isrc_code, spotify_link, cover_art_url, audio_file_url, client_email, client_phone, notes, status (default 'New'), created_at.

Supabase Storage buckets: `cover-art` and `audio-files`, both private, admin-accessible only.

**Environment variables:**

Use environment variables for: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_USERNAME, ADMIN_PASSWORD_HASH.

**Referral tracking note**

The link soundbridge.live/register?ref=mbgsonics must be used consistently across the entire site (homepage and confirmation page) so any SoundBridge signups originating here are attributed to MBG Sonics.

**General rules**

MBG Sonics branding throughout. Mobile responsive. No payment processing needed on this site. Files in Supabase Storage are temporary staging only, not permanent hosting — admin downloads them and sends to Symphonic manually.

