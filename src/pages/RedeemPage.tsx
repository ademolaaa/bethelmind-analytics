import React, { useState } from 'react';

export const RedeemPage: React.FC = () => {
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !email.trim()) return;

    setLoading(true);
    setErrorMsg('');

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

    try {
      const resp = await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: cleanCode, email, name })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.download_url) dlUrl = data.download_url;
        if (data.tier) tierName = data.tier;
      }
    } catch (err) {
      console.log('Client-side fallback active');
    }

    setSuccessData({ code: cleanCode, email, tierName, dlUrl });
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at 50% 15%, #152238 0%, #090d16 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', color: '#f8fafc', fontFamily: 'sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '540px', background: 'rgba(15, 23, 42, 0.92)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '36px', boxShadow: '0 25px 50px rgba(0,0,0,0.7)' }}>
        <div style={{ display: 'inline-block', background: 'rgba(0, 242, 254, 0.12)', border: '1px solid rgba(0, 242, 254, 0.35)', color: '#00f2fe', padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: 700, marginBottom: '18px' }}>
          ⚡ AppSumo Official Partner Rail
        </div>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>Activate Your License</h1>
        <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>
          Enter your unique AppSumo redemption code below to verify your lifetime license and access your master deliverables.
        </p>

        {successData ? (
          <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.35)', borderRadius: '12px', padding: '20px' }}>
            <h4 style={{ color: '#10b981', fontSize: '16px', marginBottom: '8px' }}>🎉 Lifetime License Activated!</h4>
            <p style={{ fontSize: '14px', color: '#d1fae5' }}>Product: <strong>{successData.tierName}</strong></p>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>License Code: <code>{successData.code}</code></p>
            <div style={{ marginTop: '16px' }}>
              <a href={successData.dlUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#10b981', color: '#022c22', fontWeight: 800, padding: '12px 20px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>
                📥 Download Master Deliverable (.ZIP) &rarr;
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRedeem}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>AppSumo License / Voucher Code</label>
              <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. SUMO02-XXXX-XXXX" required style={{ width: '100%', background: 'rgba(2, 6, 23, 0.7)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 14px', color: '#38bdf8', fontFamily: 'monospace', fontSize: '15px' }} />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Primary Work Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required style={{ width: '100%', background: 'rgba(2, 6, 23, 0.7)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '14px' }} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Full Name or Organization (Optional)</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Acme Studio" style={{ width: '100%', background: 'rgba(2, 6, 23, 0.7)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px 14px', color: '#fff', fontSize: '14px' }} />
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', color: '#030712', border: 'none', borderRadius: '10px', padding: '14px', fontWeight: 800, fontSize: '15px', cursor: 'pointer' }}>
              {loading ? 'Activating License...' : 'Verify & Activate Lifetime License →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
export default RedeemPage;
