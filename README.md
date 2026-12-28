# Ever Spark Technologies website

Public website and admin, built with Next.js. It contains no HR or ERP features and no code from the previous repository.

## Run it on your computer

    npm install --ignore-scripts
    npm run dev -- -p 3210

Run these inside this folder. Open http://localhost:3210 for the website and http://localhost:3210/admin for the admin. The first time, the admin asks you to create your account. This only works on your own computer; on a live site use step 4 below. Without a database, content is kept in `.data/db.json`.

## Put it online

For Vercel, follow `docs/deploy-vercel.md`. The steps below are for your own server.

1. Create a new Postgres database. Do not reuse the database or keys from the previous website.
2. Set these on the host:
   - `DATABASE_URL`: the database connection string
   - `SESSION_SECRET`: a random string of 32 characters or more
   - `NEXT_PUBLIC_SITE_URL`: `https://www.eversparktech.com`
3. Install, build, remove the packages only needed for building, then start:

       npm ci --ignore-scripts
       npm run build
       npm prune --omit=dev --ignore-scripts
       npm run start

   Tables and starting content are created on first use.
4. With the same `DATABASE_URL` set, run `npm run admin:create` to make the first account.

The database must be reachable during the build, because public pages are built from it.

Do not upload `node_modules`, `.next`, `.data` or `.env.local` from your computer.

## Where things are

- Text, photos, products, projects, blog: the admin
- Starting content, used only when the database is empty: `content/seed.ts`
- Colours, font and text sizes: `app/globals.css`. To use Gilroy, add the licensed font files and change `--font-sans`
- What each admin form contains: `lib/collections.ts`
- Page plan and design decisions: `docs/landing-page-brief.md`
