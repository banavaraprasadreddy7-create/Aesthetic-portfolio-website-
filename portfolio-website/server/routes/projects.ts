import { Router } from 'express';
import { projects } from '../../src/data/portfolio.ts';

export const projectsRouter = Router();

const projectsData = projects.map((project) => ({
  id: project.id,
  title: project.name,
  subtitle: project.summary,
  category: project.category,
  status: project.status,
  repository: project.repository,
}));

projectsRouter.get('/', (_req, res) => {
  res.json({
    success: true,
    totalProjects: projectsData.length,
    projects: projectsData
  });
});
