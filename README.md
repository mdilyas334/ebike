# Punjab E-Bike Tracking & Community

Independent applicant-support platform. **Not affiliated with the Punjab Government or the Bank of Punjab.**

## Stack
React + Vite + Tailwind → Netlify → Netlify Function (`netlify/functions/api.js`) → Google Apps Script Web App → Google Sheets + Drive. Auth: Firebase.

## Deploy
1. Apps Script: paste `Code.gs`, set `CFG.ADMINS`, run `setup()`, deploy web app as **Me / Anyone**, copy URL.
2. Netlify: set env var `APPS_SCRIPT_URL` to that URL, connect repo, build `npm run build`, publish `dist`.
3. Firebase Console → Auth → Authorized domains: add Netlify domain + `localhost`.
4. Sign in once with the admin email → `/admin` becomes reachable.
