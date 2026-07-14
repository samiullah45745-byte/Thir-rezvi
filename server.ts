import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';

// In-memory data store
interface Job {
  id: string;
  name: string;
  category: string;
  title: string;
  location: string;
  salary?: string;
  phone: string;
  whatsappGroup?: string;
  privacy: 'Public' | 'Private';
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

interface AdRequest {
  id: string;
  title: string;
  days: number;
  totalAmount: number;
  paymentMethod: string;
  transactionId: string;
  mediaFile?: string;
  mediaType?: 'image' | 'video';
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  approvedAt?: string;
}

let settings = {
  jazzCashNumber: '03000000000',
  easypaisaNumber: '03000000000'
};

let adRequests: AdRequest[] = [];

let jobs: Job[] = [
  {
    id: '1',
    name: 'Ahmed Ali',
    category: 'Chef',
    title: 'Experienced Pakistani Chef required',
    location: 'Lahore, Gulberg',
    salary: '60,000 PKR',
    phone: '03001234567',
    privacy: 'Public',
    status: 'Approved',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Karim',
    category: 'Waiter',
    title: 'Need 2 Waiters for Evening Shift',
    location: 'Karachi, Clifton',
    salary: '25,000 PKR',
    phone: '03111234567',
    privacy: 'Public',
    status: 'Approved',
    createdAt: new Date().toISOString(),
  }
];

let specialRevealLinks: Record<string, string> = {}; // linkCode -> jobId

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));

  // Admin Auth Middleware
  const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'pakistan123';
  
  const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (authHeader === `Bearer ${ADMIN_SECRET}`) {
      next();
    } else {
      res.status(401).json({ error: 'Unauthorized admin access' });
    }
  };

  app.post('/api/admin/verify', (req, res) => {
    if (req.body.key === ADMIN_SECRET) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: 'Invalid key' });
    }
  });

  // API Routes
  
  // Settings
  app.get('/api/settings', (req, res) => {
    res.json(settings);
  });

  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    settings = { ...settings, ...req.body };
    res.json({ success: true, settings });
  });

  // Ads
  app.get('/api/ads', (req, res) => {
    const now = new Date().getTime();
    const activeAds = adRequests.filter(a => {
      if (a.status !== 'Approved' || !a.approvedAt) return false;
      const expiresAt = new Date(a.approvedAt).getTime() + (a.days * 24 * 60 * 60 * 1000);
      return now < expiresAt;
    });
    res.json(activeAds);
  });

  app.post('/api/ads', (req, res) => {
    const newAd: AdRequest = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    adRequests.push(newAd);
    res.json({ success: true, ad: newAd });
  });

  app.post('/api/ads/direct-pay', (req, res) => {
    // Simulated direct USSD push checkout for JazzCash / Easypaisa
    // In production, this requires real Merchant API credentials, HMAC hashing, etc.
    const newAd: AdRequest = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      transactionId: 'AUTO-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      status: 'Approved', // Auto-approved because payment is handled by API
      createdAt: new Date().toISOString(),
      approvedAt: new Date().toISOString(),
    };
    adRequests.push(newAd);
    res.json({ success: true, ad: newAd });
  });

  app.get('/api/admin/ads', requireAdmin, (req, res) => {
    res.json(adRequests);
  });

  app.put('/api/admin/ads/:id/status', requireAdmin, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const ad = adRequests.find(a => a.id === id);
    if (ad) {
      ad.status = status;
      if (status === 'Approved') {
        ad.approvedAt = new Date().toISOString();
      }
      res.json({ success: true, ad });
    } else {
      res.status(404).json({ error: 'Ad not found' });
    }
  });

  // Get all approved jobs (Public)
  app.get('/api/jobs', (req, res) => {
    const { category } = req.query;
    let filteredJobs = jobs.filter(j => j.status === 'Approved' && j.privacy === 'Public');
    
    if (category) {
      filteredJobs = filteredJobs.filter(j => j.category === category);
    }
    
    // Mask phone number for public viewing
    const publicJobs = filteredJobs.map(j => ({ ...j, phone: 'MASKED' }));
    res.json(publicJobs);
  });
  
  // Get all jobs (Admin)
  app.get('/api/admin/jobs', requireAdmin, (req, res) => {
    res.json(jobs);
  });

  // Post a new job
  app.post('/api/jobs', (req, res) => {
    const newJob: Job = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    jobs.push(newJob);
    res.json({ success: true, job: newJob });
  });

  // Update job status (Admin)
  app.put('/api/admin/jobs/:id/status', requireAdmin, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const job = jobs.find(j => j.id === id);
    if (job) {
      job.status = status;
      res.json({ success: true, job });
    } else {
      res.status(404).json({ error: 'Job not found' });
    }
  });

  // Generate Reveal Link (Admin)
  app.post('/api/admin/jobs/:id/reveal-link', requireAdmin, (req, res) => {
    const { id } = req.params;
    const code = Math.random().toString(36).substr(2, 6).toUpperCase();
    specialRevealLinks[code] = id;
    res.json({ success: true, linkCode: code });
  });

  // Reveal Phone Number with Special Code
  app.get('/api/reveal/:code', (req, res) => {
    const { code } = req.params;
    const jobId = specialRevealLinks[code];
    if (!jobId) {
      return res.status(404).json({ error: 'Invalid or expired link' });
    }
    
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      res.json({ success: true, phone: job.phone });
    } else {
      res.status(404).json({ error: 'Job not found' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
