# Put the website online with Vercel and Supabase

Vercel runs the website and the admin. Supabase keeps the content, photos, blog articles, quote requests and admin accounts.

The current website also runs on Vercel. These steps create a separate project, so the current website stays online until step 6.

## What you need

| What | Notes |
|---|---|
| Vercel account on the Pro plan | Vercel allows its free Hobby plan only for personal or non commercial use. Check the current price on vercel.com/pricing |
| New project | Name it for example `everspark-website`. Do not reuse the old project or its settings |
| New Supabase project | Choose Ireland, which matches `vercel.json`. Do not reuse a project from the old website or the ERP |
| Access to the domain | Only for step 6 |

## 1. Create the project

On vercel.com choose Add New, Project, and import `abdisag1/Eversparkwebsite` from GitHub. The old repository has almost the same name but another owner, so check the owner first. Leave the build settings as they are and press Deploy.

This first version is only a test. It shows the starting content, and the admin does not work until steps 2 to 4 are done.

## 2. Create the database

1. On supabase.com choose New project. Name it for example `everspark-website`.
2. Let it generate the database password and save it in your password manager. A password with only letters and numbers avoids problems in step 3.
3. Region: West EU (Ireland), `eu-west-1`.
4. When the project is ready, press Connect at the top and copy the connection string for the **Transaction pooler**. It contains `pooler.supabase.com` and ends in `:6543/postgres`. The direct connection does not work from Vercel.
5. Replace `[YOUR-PASSWORD]` in it with the password from point 2, without the brackets.

You do not need to create any tables. The website does that itself and locks them, so Supabase's public API cannot read them.

## 3. Add the settings

In the Vercel project, Settings, Environment Variables. Choose Production only, and mark the first two as sensitive:

| Name | Value |
|---|---|
| `DATABASE_URL` | The full connection string from step 2 |
| `SESSION_SECRET` | A new random value. Make one with the command below, and do not share it |
| `NEXT_PUBLIC_SITE_URL` | `https://www.eversparktech.com` |

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

## 4. Deploy again

Open Deployments, then the menu beside the latest one, and choose Redeploy. The tables and starting content are created during this build. The website is then at an address ending in `vercel.app`.

## 5. Create your admin account

1. In the website folder on your computer, make a file named `.env.live` with one line, using the same connection string:

       DATABASE_URL=postgresql://...

2. In a terminal inside that folder:

       node --env-file=.env.live scripts/create-admin.ts

   The first line it prints must say "Saving to the database at" and a Supabase address. If not, stop with Ctrl+C and check the file.

3. Delete `.env.live`. Do not name it `.env.local`, or the preview on your computer would change the live website.

Check on the `vercel.app` address: sign in at `/admin`, upload a photo, change a text and see it on the site, and send a test quote request.

## 6. Move the domain

When you are happy with it, remove `www.eversparktech.com` and `eversparktech.com` from the old project (Settings, Domains) and add both to the new one, with the first as the main address. Leave email (MX) records at your domain provider as they are.

Keep the old project for a few weeks. Moving the domains back restores the old website.

## Good to know

- Photos uploaded in the admin can be up to 4 MB, which fits Vercel's limit of 4.5 MB per request
- Photos and quote requests are stored in the database. Supabase makes daily backups on its Pro plan, and may pause a Free plan project after a week with little activity. Use Pro once the website is live
- Code changes pushed to the `main` branch on GitHub go live by themselves. Text and photos change in the admin and need no deploy
- `vercel.json` runs the website in Dublin, next to the database in Ireland. If you choose another place for the database, change it there too
