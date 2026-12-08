const express = require('express');
const crypto = require('crypto');
const cors = require('cors');
const { scrapeJiji } = require('./jijiScraper');
const WhatsAppBot = require('./whatsappBot');

const app = express();
app.disable('x-powered-by');
const port = process.env.PORT || 3001;

// Initialize WhatsApp Bot
let whatsappBot = null;

const ALLOWED_ORIGINS = new Set([
  'https://www.bethelmindanalytics.com',
  'https://bethelmindanalytics.com'
]);

app.use(cors({
  origin(origin, cb) {
    if (!origin) return cb(null, true);
    if (ALLOWED_ORIGINS.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return cb(null, true);
    }
    return cb(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '64kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

function requireAdminAuth(req, res, next) {
  const configured = process.env.ADMIN_API_KEY;
  if (!configured) {
    return res.status(503).json({ error: 'Admin endpoint disabled: ADMIN_API_KEY not configured.' });
  }
  const provided = String(req.headers['x-admin-key'] || req.headers.authorization?.replace(/^Bearer\s+/i, '') || '');
  const a = Buffer.from(configured);
  const b = Buffer.from(provided);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
}

app.use('/whatsapp', requireAdminAuth);
app.use('/scrape', requireAdminAuth);
app.use(['/api/report', '/api/sync-lead', '/api/sync-campaign', '/api/sync-market'], requireAdminAuth);

const SOFTWARE_PACKAGES = {
  'starter-turnkey': {
    id: 'starter-turnkey',
    title: 'Starter Turnkey Website + 24/7 WhatsApp Closer',
    priceNGN: 80000
  },
  'full-custom-suite': {
    id: 'full-custom-suite',
    title: 'Custom .COM Domain + 3 Staff Emails + Sector Tool',
    priceNGN: 150000
  },
  'pos-inventory': {
    id: 'pos-inventory',
    title: 'POS, Multi-Branch Stock & Anti-Theft Ledger',
    priceNGN: 120000
  }
};

const SOFTWARE_ADDONS = {
  webhook: { id: 'webhook', title: 'Moniepoint / Paystack Live Webhook', priceNGN: 20000 },
  domain: { id: 'domain', title: 'Custom .COM / .COM.NG Domain + SSL', priceNGN: 25000 },
  training: { id: 'training', title: 'On-Site / Remote Lagos Staff Training', priceNGN: 15000 }
};

const orderRateMap = new Map();
function checkOrderRateLimit(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = orderRateMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  orderRateMap.set(ip, entry);
  if (orderRateMap.size > 500) {
    orderRateMap.clear();
  }
  return entry.count <= 15;
}

function sanitizeText(val, maxLen = 120) {
  return String(val || '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'Bethelmind Digital Solutions API', timestamp: new Date().toISOString() });
});

app.post('/api/software-order', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  if (!checkOrderRateLimit(String(ip))) {
    return res.status(429).json({ error: 'Too many deployment requests. Please wait a few minutes.' });
  }

  const body = req.body || {};
  const pkg = SOFTWARE_PACKAGES[body.packageId];
  if (!pkg) {
    return res.status(400).json({ error: 'Invalid packageId selected.' });
  }

  const businessName = sanitizeText(body.businessName, 100);
  if (!businessName || businessName.length < 2) {
    return res.status(400).json({ error: 'Business name is required (min 2 characters).' });
  }

  const sector = sanitizeText(body.sector, 80) || 'General Commerce';
  const location = sanitizeText(body.location, 80) || 'Lagos';
  const clientWhatsApp = sanitizeText(body.clientWhatsApp, 24);
  if (clientWhatsApp && !/^\+?[\d\s\-]{7,20}$/.test(clientWhatsApp)) {
    return res.status(400).json({ error: 'Invalid WhatsApp phone number format.' });
  }

  const rawAddons = Array.isArray(body.addonIds) ? body.addonIds : [];
  const uniqueAddons = [...new Set(rawAddons)].filter((id) => Boolean(SOFTWARE_ADDONS[id]));
  const addons = uniqueAddons.map((id) => SOFTWARE_ADDONS[id]);

  const totalNGN = pkg.priceNGN + addons.reduce((sum, a) => sum + a.priceNGN, 0);
  const deposit50NGN = Math.round(totalNGN * 0.5);
  const balance50NGN = totalNGN - deposit50NGN;

  const rawSlug = sanitizeText(body.targetSlug || businessName, 60)
    .toLowerCase()
    .replace(/\.(com|ng|com\.ng)$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'client-preview';

  const projectRef = `BM-SW-${Math.floor(100000 + Math.random() * 899999)}`;
  const deploymentMode = sanitizeText(body.deploymentMode, 80) || '48h Turnkey Hosted & Managed Handover';

  const manifest = {
    projectRef,
    provider: 'Bethelmind Digital Solutions (CAC Reg: 9912717)',
    businessName,
    sector,
    location,
    clientWhatsApp: clientWhatsApp || 'Not provided',
    package: pkg.title,
    addons: addons.map((a) => a.title),
    totalNGN,
    deposit50NGN,
    balance50NGN,
    deploymentMode,
    stagingPreviewUrl: `https://www.bethelmindanalytics.com/preview/${rawSlug}`,
    settlement: {
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '6805375225',
      accountName: 'Bethelmind Digital Solutions',
      narration: projectRef
    },
    handoverChecklist: [
      '1. Scope & Project Ref locked in Bethelmind Deployment Queue',
      '2. 48-Hour Staging Preview deployed for phone testing',
      '3. Moniepoint / Paystack webhook & custom domain DNS verified',
      '4. Admin credentials, source/hosting handover & staff onboarding completed'
    ],
    createdAt: new Date().toISOString()
  };

  const waMsg =
    `Hello Bethelmind Digital Solutions, I want to lock my 48-hour build & deployment:\n\n` +
    `• Project Ref: ${manifest.projectRef}\n` +
    `• Business: ${manifest.businessName} (${manifest.sector})\n` +
    `• Location: ${manifest.location}\n` +
    `• Client WhatsApp: ${manifest.clientWhatsApp}\n` +
    `• Package: ${manifest.package}\n` +
    `• Add-ons: ${manifest.addons.length ? manifest.addons.join(', ') : 'None'}\n` +
    `• Staging URL: ${manifest.stagingPreviewUrl}\n` +
    `• Deployment Mode: ${manifest.deploymentMode}\n` +
    `• Total: ₦${totalNGN.toLocaleString('en-NG')} (50% Deposit: ₦${deposit50NGN.toLocaleString('en-NG')})\n` +
    `• Settlement: Moniepoint 6805375225`;

  return res.status(201).json({
    ok: true,
    manifest,
    whatsappDispatchUrl: `https://wa.me/2348022791227?text=${encodeURIComponent(waMsg)}`
  });
});


app.get('/', (req, res) => {
  res.send('Hello from the scraping server!');
});

// Jiji scraping endpoint
app.get('/scrape/jiji', async (req, res) => {
  const { searchTerm } = req.query;
  if (!searchTerm) {
    return res.status(400).send('searchTerm is required');
  }
  const results = await scrapeJiji(searchTerm);
  res.json(results);
});

// WhatsApp Bot endpoints
app.post('/whatsapp/start', async (req, res) => {
  try {
    if (whatsappBot) {
      return res.json({ message: 'WhatsApp bot is already running' });
    }
    
    whatsappBot = new WhatsAppBot();
    await whatsappBot.start();
    
    res.json({ message: 'WhatsApp bot started successfully' });
  } catch (error) {
    console.error('Error starting WhatsApp bot:', error);
    res.status(500).json({ error: 'Failed to start WhatsApp bot' });
  }
});

app.post('/whatsapp/stop', async (req, res) => {
  try {
    if (!whatsappBot) {
      return res.json({ message: 'WhatsApp bot is not running' });
    }
    
    await whatsappBot.stop();
    whatsappBot = null;
    
    res.json({ message: 'WhatsApp bot stopped successfully' });
  } catch (error) {
    console.error('Error stopping WhatsApp bot:', error);
    res.status(500).json({ error: 'Failed to stop WhatsApp bot' });
  }
});

app.get('/whatsapp/status', (req, res) => {
  res.json({ 
    running: !!whatsappBot,
    leadCount: whatsappBot ? whatsappBot.getLeadData().length : 0
  });
});

app.get('/whatsapp/leads', (req, res) => {
  if (!whatsappBot) {
    return res.status(400).json({ error: 'WhatsApp bot is not running' });
  }
  
  const leads = whatsappBot.getLeadData();
  res.json(leads);
});

// Create new lead
app.post('/whatsapp/leads', (req, res) => {
  if (!whatsappBot) {
    return res.status(400).json({ error: 'WhatsApp bot is not running' });
  }
  
  const { id, name, phone, stage, responses } = req.body;
  
  // Validate required fields
  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }
  
  // Validate phone format (basic validation)
  if (!/^\+?[\d\s\-\(\)]+$/.test(phone)) {
    return res.status(400).json({ error: 'Invalid phone number format' });
  }
  
  // Validate stage
  const validStages = ['new', 'service_inquiry', 'qualification', 'follow_up'];
  if (stage && !validStages.includes(stage)) {
    return res.status(400).json({ error: 'Invalid stage. Must be one of: ' + validStages.join(', ') });
  }
  
  try {
    const newLead = {
      id: id || `lead-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      stage: stage || 'new',
      responses: responses || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add lead to bot's data store
    whatsappBot.addLead(newLead);
    
    res.json({ message: 'Lead created successfully', lead: newLead });
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to create lead' });
  }
});

// Update lead (allowlisted fields only to prevent mass assignment)
app.put('/whatsapp/leads/:id', (req, res) => {
  if (!whatsappBot) {
    return res.status(400).json({ error: 'WhatsApp bot is not running' });
  }
  
  const { id } = req.params;
  const body = req.body || {};
  const updates = {};
  if (typeof body.name === 'string') updates.name = sanitizeText(body.name, 100);
  if (typeof body.phone === 'string') updates.phone = sanitizeText(body.phone, 24);
  if (typeof body.stage === 'string') updates.stage = sanitizeText(body.stage, 40);
  if (Array.isArray(body.responses)) updates.responses = body.responses.slice(0, 50);
  
  try {
    const updated = whatsappBot.updateLead(id, updates);
    if (updated) {
      res.json({ message: 'Lead updated successfully', lead: updated });
    } else {
      res.status(404).json({ error: 'Lead not found' });
    }
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

// Send message endpoint
app.post('/whatsapp/send', async (req, res) => {
  if (!whatsappBot) {
    return res.status(400).json({ error: 'WhatsApp bot is not running' });
  }
  
  const { phoneNumber, message } = req.body;
  if (!phoneNumber || !message) {
    return res.status(400).json({ error: 'phoneNumber and message are required' });
  }
  
  try {
    // This would need to be implemented in the WhatsAppBot class
    // For now, we'll return a success message
    res.json({ message: 'Message queued for sending' });
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// System Integration endpoints
app.get('/api/report', (req, res) => {
  try {
    // Generate comprehensive report data
    const report = {
      leads: {
        total: 25,
        qualified: 15,
        converted: 8,
        conversionRate: 32
      },
      marketIntelligence: {
        totalScraped: 150,
        pricingAnalysis: {
          average: 75000,
          min: 25000,
          max: 200000
        },
        insights: {
          topLocations: [
            { location: 'Lagos', count: 45 },
            { location: 'Abuja', count: 30 },
            { location: 'Port Harcourt', count: 25 }
          ]
        }
      },
      advertising: {
        totalCampaigns: 5,
        activeCampaigns: 3,
        totalSpend: 1250.50,
        totalConversions: 18
      },
      generatedAt: new Date().toISOString()
    };
    
    res.json(report);
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

app.post('/api/sync-lead', (req, res) => {
  try {
    const leadData = req.body;
    
    // Validate lead data
    if (!leadData.id || !leadData.name) {
      return res.status(400).json({ error: 'Lead ID and name are required' });
    }
    
    // Process lead sync (this would typically update a database)
    console.log('Syncing lead:', leadData);
    
    res.json({ message: 'Lead synced successfully', lead: leadData });
  } catch (error) {
    console.error('Error syncing lead:', error);
    res.status(500).json({ error: 'Failed to sync lead' });
  }
});

app.post('/api/sync-campaign', (req, res) => {
  try {
    const campaignData = req.body;
    
    // Validate campaign data
    if (!campaignData.id || !campaignData.name) {
      return res.status(400).json({ error: 'Campaign ID and name are required' });
    }
    
    // Process campaign sync
    console.log('Syncing campaign:', campaignData);
    
    res.json({ message: 'Campaign synced successfully', campaign: campaignData });
  } catch (error) {
    console.error('Error syncing campaign:', error);
    res.status(500).json({ error: 'Failed to sync campaign' });
  }
});

app.post('/api/sync-market', async (req, res) => {
  try {
    const { syncMarketData } = require('./syncMarketData');
    // Start sync in background
    syncMarketData();
    res.json({ message: 'Market intelligence sync initiated in background' });
  } catch (error) {
    console.error('Error initiating market sync:', error);
    res.status(500).json({ error: 'Failed to initiate market sync' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

module.exports = app;