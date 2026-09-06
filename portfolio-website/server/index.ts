import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { contactRouter } from './routes/contact';
import { telemetryRouter } from './routes/telemetry';
import { projectsRouter } from './routes/projects';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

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

// Start Express Backend Server
app.listen(PORT, () => {
  console.log(`⚡ [ECE Backend] Express API Server listening on http://localhost:${PORT}`);
});
