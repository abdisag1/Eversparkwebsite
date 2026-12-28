# Put the website on Vercel

The current website also runs on Vercel. These steps create a separate project, so the current website stays online until step 6.

## What you need

| What | Notes |
|---|---|
| Vercel account on the Pro plan | Vercel allows its free Hobby plan only for personal or non commercial use. Check the current price on vercel.com/pricing |
| New project | Name it for example `everspark-website`. Do not reuse the old project or its settings |
| New Postgres database | Neon, from the Storage tab of the project. Choose Frankfurt, which matches `vercel.json` |
| Access to the domain | Only for step 6 |

## 1. Create the project

On vercel.com choose Add New, Project, and import `abdisag1/Eversparkwebsite` from GitHub. The old repository has almost the same name but another owner, so check the owner first. Leave the build settings as they are and press Deploy.

This first version is only a test. It shows the starting content, and the admin does not work until steps 2 to 4 are done.

## 2. Create the database

In the new project on vercel.com, open Storage, create a Neon database in Frankfurt and connect it to the project.

- Connect it to Production only
- Leave the custom name for the variables empty, so the setting is called `DATABASE_URL`
- Leave token (OIDC) sign in off, because the website needs an address that includes the password

## 3. Add the settings

In Settings, Environment Variables, for Production:

| Name | Value |
|---|---|
| `DATABASE_URL` | Added by Neon in step 2 |
| `SESSION_SECRET` | A new random value. Make one with the command below, and do not share it |
| `NEXT_PUBLIC_SITE_URL` | `https://www.eversparktech.com` |

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

## 4. Deploy again

Open Deployments, then the menu beside the latest one, and choose Redeploy. The tables and starting content are created during this build. The website is then at an address ending in `vercel.app`.

## 5. Create your admin account

In a terminal, inside the website folder:

    vercel login
    vercel link

Choose your team and link to the project from step 1. Then:

    vercel env pull .env.vercel --environment=production
    node --env-file=.env.vercel scripts/create-admin.ts

The first line it prints must say "Saving to the database at" and a Neon address. If it says `DATABASE_URL` is empty, stop with Ctrl+C, copy the connection string from Neon into `.env.vercel` and run it again.

Then delete `.env.vercel`. Do not name it `.env.local`, or the preview on your computer would change the live website.

Check on the `vercel.app` address: sign in at `/admin`, upload a photo, change a text and see it on the site, and send a test quote request.

## 6. Move the domain

When you are happy with it, remove `www.eversparktech.com` and `eversparktech.com` from the old project (Settings, Domains) and add both to the new one, with the first as the main address. Leave email (MX) records at your domain provider as they are.

Keep the old project for a few weeks. Moving the domains back restores the old website.

## Good to know

- Photos uploaded in the admin can be up to 4 MB, which fits Vercel's limit of 4.5 MB per request
- Photos and quote requests are stored in the database, so turn on its backups
- Code changes pushed to the `main` branch on GitHub go live by themselves. Text and photos change in the admin and need no deploy
- `vercel.json` sets the Frankfurt region. If you choose another place for the database, change it there too
