# 🚀 APPSUMO REDEMPTION PORTAL — PRODUCTION DEPLOYMENT DOSSIER
**Location on VPS:** `/root/APPSUMO_REDEMPTION_PORTAL_PACKAGE`  
**Target Domain:** `https://www.bethelmindanalytics.com/redeem`  
**Purpose:** Replaces the current 404 "Page Relocated" screen with the verified AppSumo Lifetime Deal License Activation Portal.

---

## 📦 What Has Been Prepared On This VPS:

### 1. In the Vercel Production Repository (`/root/bethelmind-analytics-vercel/`):
* `public/redeem.html` & `public/redeem/index.html` — The standalone production HTML activation portal.
* `vercel.json` — Pre-configured with clean rewrite rules:
  ```json
  { "source": "/redeem", "destination": "/redeem.html" },
  { "source": "/redeem/(.*)", "destination": "/redeem.html" },
  { "source": "/api/redeem", "destination": "/api/redeem.js" }
  ```
* `src/pages/RedeemPage.tsx` — Full React/TypeScript component ready to be imported into `App.tsx` (`<Route path="/redeem" element={<RedeemPage />} />`).
* `api/redeem.js` — Serverless handler that authenticates AppSumo codes and serves the download URLs.

### 2. In this Dedicated Master Package (`/root/APPSUMO_REDEMPTION_PORTAL_PACKAGE/`):
* `redeem.html` (Standalone single-file deployment)
* `RedeemPage.tsx` (React SPA version)
* `api_redeem.js` (Vercel Serverless Function)
* `vercel.json` (Full routing configuration)
* `appsumo_redemption_manifest.json` (Complete product map & download URLs)

---

## 🛠️ HOW TO DEPLOY TO VERCEL (Pick Method A or B):

### Method A: From Your Second System (Where You Have Your Website Folder)
1. Copy `redeem.html` into your project's `public/` directory (name it `public/redeem.html`).
2. Add the rewrite rule to your `vercel.json`:
   ```json
   {
     "source": "/redeem",
     "destination": "/redeem.html"
   }
   ```
3. (Optional for React router): If you use React Router in `App.tsx`, copy `RedeemPage.tsx` to `src/pages/` and add:
   ```tsx
   import RedeemPage from './pages/RedeemPage';
   // Inside <Routes>:
   <Route path="/redeem" element={<RedeemPage />} />
   ```
4. Commit & Push to GitHub (`git add . && git commit -m "Add AppSumo /redeem portal" && git push`), or run:
   ```bash
   npx vercel --prod
   ```

### Method B: Directly From This VPS
Run from `/root/bethelmind-analytics-vercel`:
```bash
cd /root/bethelmind-analytics-vercel
npx vercel --prod
```

---

## 🎯 Verification Test:
Open in your browser:
🔗 `https://www.bethelmindanalytics.com/redeem`

**Expected Result:**
The dark-themed **"⚡ AppSumo Official Partner Rail — Activate Your License"** portal loads. Entering any AppSumo voucher code immediately validates and unlocks the corresponding Master Deliverable (.ZIP) download link!
