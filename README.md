# Evidence. Surgical Trials | background alerts and expanded discovery

This release focuses **only** on the two requested improvements: genuine background push notifications and broader trial discovery. It retains the existing interface, curated Landmark library, bookmarks and comparison features from the supplied upgraded baseline.

## What changed

- **Background notifications**: a Cloudflare Worker runs every six hours even when the website is closed. It checks ClinicalTrials.gov and, daily, PubMed. It stores discoveries in Cloudflare D1 and sends standards-based Web Push to subscribed devices.
- **Alert frequency**: immediate, daily and weekly modes are implemented server-side, with notifications matched to the selected specialties and event types. Daily and weekly are approximate delivery windows based on the six-hour scheduled check, not a guaranteed clock time.
- **Notification controls**: subscribe, change alert preferences and unsubscribe on each device. A device must be subscribed separately. Initial scans seed the database without notifying users of historic studies.
- **Broader discovery**: the website scans up to 12 ClinicalTrials.gov pages per specialty instead of four, fetches up to 30 recent PubMed publications per specialty instead of 12, and includes additional benign Upper GI, HPB and hernia search terms. The worker scans up to three registry pages per specialty per run and up to 60 recent PubMed publications per specialty per daily scan.
- **Discovery endpoint**: `/discover?specialty=uppergi` exposes the latest indexed records from the backend. The existing browser feeds still work independently.

## What is not included

No AI appraisal, journal club exports, Australian registry integration, automatic landmark classification or cross-device reading-list sync. Registry search is **broader but not exhaustive**: results are bounded, terminology is imperfect and many important surgical RCTs are not labelled Phase III. PubMed publication-type indexing may lag. Alerts indicate newly discovered records or registry updates, not necessarily newly conducted or clinically practice-changing studies. Clinical use requires verification against the primary source.

## Publish the free static website on GitHub and Cloudflare Pages

1. Download the ZIP and extract it. Create a GitHub repository, e.g. `evidence-surgical-trials`.
2. Upload the **contents** of `evidence-site` into the repository root, not the ZIP file itself.
3. In Cloudflare, choose **Workers & Pages > Create > Pages > Connect to Git**, authorise GitHub, select the repository and deploy with no build command and output directory `/` (repository root).
4. Visit your `https://YOUR-PROJECT.pages.dev` URL. On iPhone, open in Safari and use **Share > Add to Home Screen**. On Android, install the web app through the browser.

## Enable genuine background notifications (Cloudflare Worker + D1)

The site alone cannot send background notifications. The steps below deploy the service that does so. A computer with Node.js LTS is required for the initial setup.

1. In `worker/wrangler.toml`, review the Worker name and cron schedule.
2. Open a terminal inside the `worker` folder. Run `npm install` and `npx wrangler login`.
3. Run `npx wrangler d1 create evidence-db` and copy the returned `database_id` into `wrangler.toml`.
4. Run `npm run db:init` to create the database tables. **For users who deployed the previous worker database**, do not use this step alone: apply `migrate-from-v1.sql` instead, once, after backing up the database.
5. Generate VAPID keys with `npm run vapid`. Save both keys privately. The public key will also be pasted into the website HTML. **Never commit the private key to GitHub.**
6. Set Worker secrets with `npx wrangler secret put VAPID_PRIVATE_KEY`, `npx wrangler secret put VAPID_PUBLIC_KEY`, and `npx wrangler secret put VAPID_SUBJECT`. The subject should be `mailto:your-email@example.com` with your own email address.
7. Set the allowed website origin with `npx wrangler secret put SITE_ORIGIN`, entering your **exact** `https://YOUR-PROJECT.pages.dev` origin (no trailing slash). For multiple allowed origins, use a comma-separated list.
8. Run `npm run deploy`. Copy the Worker URL, e.g. `https://evidence-trial-alerts.YOUR-SUBDOMAIN.workers.dev`.
9. In the root `index.html`, locate `EVIDENCE_API` and `EVIDENCE_VAPID_PUBLIC_KEY`. Enter your Worker URL and the **public** VAPID key. Commit and push the file to GitHub so Cloudflare Pages redeploys.
10. Open the installed web app on your phone. Go to **Alerts**, choose your specialties, notification events and frequency, then tap **Subscribe this device**. Grant notification permission. Repeat on each device where you want alerts.
11. The first scheduled scan seeds the database. Subsequent scans can trigger notifications when matching discoveries or changes appear. Use the **Disable background alerts** control to unsubscribe a device.

## Important operational considerations

- The Worker must remain deployed and its six-hour cron trigger enabled. Cloudflare free-tier limits and availability can change; modest usage is expected to fit but is not guaranteed. Check the Cloudflare dashboard for failures.
- iOS Web Push requires a supported iOS version, an installed Home Screen web app and permission. Notifications are not guaranteed to arrive immediately on every device because of OS delivery policies.
- Push subscriptions are stored in D1. Publish a privacy notice before inviting public subscribers, and do not store patient information. The `/subscribe` endpoint validates input and restricts browser CORS origins but **is not authenticated**. For a public high-traffic service, add rate limiting and abuse controls.
- The Worker uses the `web-push` npm package with `nodejs_compat`. **Cloudflare compatibility has not been verified in a live deployment.** Test the deployed Worker end-to-end before relying on it; the package may need a Workers-native Web Push implementation if its Node dependencies fail.
- ClinicalTrials.gov and PubMed are external services. Rate limits, API outages and query syntax can affect coverage. Daily/weekly digests are compiled from the indexed notification history and may be incomplete if upstream services fail.
- Keep your Worker VAPID private key secret. Changing the key pair requires resubscribing devices.

## Local checks

From the `worker` folder: `node --check index.js`. For the frontend, extract the inline JavaScript and check it with `node --check`. A real end-to-end push test requires a deployed Worker, D1 database, VAPID credentials and subscribed device.


## V3 discovery
Upload index.html and diseases.js together at the repository root. Trials > All evidence provides independent disease searches, all dates and registry statuses, optional keyword, and manual pagination. Existing recruiting feed remains Phase III. Published feed is broader but bounded. Worker monitoring is broadened to interventional registry trials and more publication types, but retains existing specialty-level scheduled limits; no historical D1 backfill or citation crawling is implemented. GIST benchmark links are manually supplied, not proof of automated retrieval.
