import { Router, type Request, type Response } from 'express';

export const projectsRouter = Router();

const projectsData = [
  {
    id: 'smart-cane',
    title: 'Smart Assistive Cane',
    subtitle: 'ESP32 & Ultrasonic Obstacle Detection for Visually Impaired',
    category: 'Embedded Systems',
    status: 'HARDWARE_VERIFIED',
    componentsCount: 5,
    metrics: {
      latency: '40 ms',
      detectionRange: '2cm - 400cm',
      collisionReduction: '85%'
    }
  }
];

// GET /api/projects - Returns ECE project catalog
projectsRouter.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    totalProjects: projectsData.length,
    projects: projectsData
  });
});
