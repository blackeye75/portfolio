# Portfolio

A personal portfolio built with Next.js (App Router), Tailwind CSS v4, and
Framer Motion, with a built-in admin panel for editing all site content
(projects, about page, tech stack, site settings) without touching code.

## Stack

- **Next.js 16** (App Router, Server Actions)
- **Tailwind CSS v4**
- **Framer Motion** for animations
- **Prisma + PostgreSQL** for content storage
- **Vercel Blob** for project image uploads (optional)
- Single-password admin auth with a signed session cookie (`jose`)

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in the values:

   ```bash
   cp .env.example .env
   ```

   - `DATABASE_URL` — a Postgres connection string. For local development
     you can point this at any Postgres instance (local or hosted, e.g.
     [Neon](https://neon.tech) has a free tier).
   - `SESSION_SECRET` — any long random string (`openssl rand -base64 32`).
   - `ADMIN_PASSWORD` — the password you'll use to log into `/admin`.
   - `BLOB_READ_WRITE_TOKEN` — only needed if you want to upload project
     images directly from the admin panel instead of pasting image URLs.

3. Push the Prisma schema to your database and seed it with the existing
   portfolio content:

   ```bash
   npm run db:push
   npm run db:seed
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Visit `http://localhost:3000` for the site and
   `http://localhost:3000/admin` to log in and edit content.

## Admin panel

Log in at `/admin/login` with `ADMIN_PASSWORD`. From the dashboard you can:

- Add, edit, delete, and reorder **projects** (with image upload or URL)
- Edit the **About page** bio, philosophy sections, and tech stack
- Manage the **experience timeline** shown on the About page
- Manage home-page **stats**, **testimonials**, and the scroll **gallery** images
- Edit **site settings** — name, tagline, hero text, socials, resume link
- Read and manage **contact form submissions**

Every change is reflected on the live site immediately (pages are rendered
per-request, not statically cached).

## Deploying to Vercel

1. Push this repo to GitHub and import it in Vercel.
2. Add a Postgres database (Vercel Postgres, Neon, or Supabase all work) and
   copy its connection string into the `DATABASE_URL` environment variable
   in your Vercel project settings.
3. Add `SESSION_SECRET` and `ADMIN_PASSWORD` as environment variables.
4. (Optional) Create a Blob store from the Vercel Storage tab and add the
   generated `BLOB_READ_WRITE_TOKEN` environment variable to enable image
   uploads from the admin panel.
5. Deploy. After the first deploy, run `npm run db:push` and
   `npm run db:seed` once locally against the production `DATABASE_URL` (or
   via `vercel env pull` + the scripts above) to create the schema and seed
   starter content.
