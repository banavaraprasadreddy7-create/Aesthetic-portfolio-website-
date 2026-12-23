import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import { contactRouter } from './routes/contact.ts';
import { telemetryRouter } from './routes/telemetry.ts';
import { projectsRouter } from './routes/projects.ts';

const app = express();
const PORT = process.env.PORT || 5000;
const siteDirectory = fileURLToPath(new URL('../dist/', import.meta.url));

if (process.env.CONTACT_ALLOWED_ORIGIN) {
  app.use(cors({ origin: process.env.CONTACT_ALLOWED_ORIGIN, methods: ['GET', 'POST', 'OPTIONS'] }));
}
app.use(express.json({ limit: '32kb' }));

// Health Check API
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'SYS_ONLINE',
    system: 'ECE Lab Backend API Server',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/contact', contactRouter);
app.use('/api/telemetry', telemetryRouter);
app.use('/api/projects', projectsRouter);
app.use(express.static(siteDirectory));

// Start Express Backend Server
app.listen(PORT, () => {
  console.log(`⚡ [ECE Backend] Express API Server listening on http://localhost:${PORT}`);
});
