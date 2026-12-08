# INSTRUCTIONS FOR SECOND AI / OPERATOR: MAKE /affiliates GO LIVE ON VERCEL

This directory (`/root/bethelmind-analytics-vercel`) contains the full production React & Vite repository for `www.bethelmindanalytics.com`.

## What Has Already Been Coded & Staged For You:
1. `src/pages/AffiliatesPage.tsx`
   - Complete native React affiliate onboarding funnel.
   - Includes hero banner, interactive 50% earnings calculator slider, 6 flagship product cards with payout calculations, swipe copy tabs, and 1-click application form.
2. `src/App.tsx`
   - Registered routes: `<Route path="/affiliates" element={<AffiliatesPage />} />` and `<Route path="/affiliate" ...>`
3. `public/affiliates.html` & `public/affiliates/index.html`
   - Direct standalone HTML version that can be served without SPA routing.
4. `vercel.json`
   - Configured with clean rewrite rules:
     `{"source": "/affiliates", "destination": "/affiliates.html"}`
     `{"source": "/affiliate", "destination": "/affiliates.html"}`

---

## HOW TO DEPLOY TO VERCEL (Pick Method 1 or 2):

### Method 1: Using Vercel CLI from this directory (Instant CLI Deploy)
Run from this directory:
```bash
cd /root/bethelmind-analytics-vercel
npx vercel --prod
```
- If prompted to link: Select the existing Vercel project `bethelmind-analytics` under your account.
- It will compile the Vite build and deploy `https://www.bethelmindanalytics.com/affiliates` live in ~45 seconds.

### Method 2: From Vercel Web Dashboard (1-Click)
1. Open https://vercel.com
2. Click on the project: `bethelmind-analytics`
3. Click **Deployments** tab
4. Click the three dots (`...`) next to the latest commit $ightarrow$ click **Redeploy**
   (All code has already been pushed to GitHub repo `https://github.com/ademolaaa/bethelmind-analytics` on branch `master`)

---

## Verification Check Once Deployed:
Run:
```bash
curl -I https://www.bethelmindanalytics.com/affiliates
```
Expected output: `HTTP/2 200`
