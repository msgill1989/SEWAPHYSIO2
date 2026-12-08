import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface AppointmentRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  department?: string;
  preferredGender?: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}

const VALID_DEPARTMENTS = new Set([
  'Physiotherapy',
  'Chiropractic',
  'Acupuncture',
  'Dietitian',
  'Massage Therapy',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/appointments', (req, res) => {
    const body = (req.body || {}) as AppointmentRequestBody;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const department = typeof body.department === 'string' ? body.department.trim() : '';
    const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredTime = typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
      return;
    }

    if (!VALID_DEPARTMENTS.has(department)) {
      res.status(400).json({ error: 'Please select a clinic department.' });
      return;
    }

    if (!preferredDate || !preferredTime) {
      res.status(400).json({ error: 'Please select a preferred date and time window.' });
      return;
    }

    const referenceCode = `SEWA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    res.status(201).json({
      received: true,
      referenceCode,
      message:
        'Your appointment request has been received. A clinic coordinator will contact you by phone or email to confirm your scheduled time.',
      requestSummary: {
        department,
        preferredDate,
        preferredTime,
      },
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Not Found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cityscape Sewa server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
