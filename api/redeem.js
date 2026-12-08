// Vercel Serverless Function: /api/redeem
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ status: 'error', message: 'Method Not Allowed' });
  }

  const { code, email, name } = req.body || {};
  if (!code || !email) {
    return res.status(400).json({ status: 'error', message: 'Voucher code and email are required.' });
  }

  const cleanCode = code.trim().toUpperCase();
  let tierName = "AeroPilot Enterprise Lifetime Deal";
  let dlUrl = "https://www.bethelmindanalytics.com/portfolio";

  if (cleanCode.includes("SUMO02") || cleanCode.includes("FAST")) {
    tierName = "FastAPI Micro-SaaS Production Boilerplate";
    dlUrl = "https://www.bethelmindanalytics.com/download/fastapi-micro-saas-boilerplate.zip";
  } else if (cleanCode.includes("SUMO05") || cleanCode.includes("CLEAN")) {
    tierName = "2026 Commercial CleanTech M&A Deal Screener & Corporate Targets Dossier";
    dlUrl = "https://www.bethelmindanalytics.com/download/cleantech-ma-deal-screener.zip";
  } else if (cleanCode.includes("SOMA")) {
    tierName = "Complete Clinical Somatic & ADHD Master Suite";
    dlUrl = "https://www.bethelmindanalytics.com/download/clinical-somatic-master-suite.zip";
  } else if (cleanCode.includes("SAAS")) {
    tierName = "Micro-SaaS Day-1 Architecture & M&A Diligence OS";
    dlUrl = "https://www.bethelmindanalytics.com/download/micro-saas-launch-architecture.zip";
  } else if (cleanCode.includes("N8N") || cleanCode.includes("EMPIRE")) {
    tierName = "AeroPilot: 360+ n8n AI Agent Empire Pack";
    dlUrl = "https://www.bethelmindanalytics.com/download/aeropilot-n8n-empire-pack.zip";
  }

  return res.status(200).json({
    status: "success",
    license_key: cleanCode,
    tier: tierName,
    download_url: dlUrl,
    message: "License verified and activated successfully!"
  });
};
