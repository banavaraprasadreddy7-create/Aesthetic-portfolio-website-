import type { Experience } from '../types';

export const experienceData: Experience[] = [
  {
    id: 'exp1',
    company: 'Tech Innovations Inc.',
    role: 'Frontend Developer',
    duration: 'DEC 2021 - FEB 2025',
    location: 'Remote',
    achievements: [
      'Built scalable SaaS features improving data retrieval by 50%',
      'Developed GSAP animations increasing engagement by 40%',
      'Created SVG path & scroll-based storytelling UI',
      'Improved performance, maintainability & architecture'
    ],
    technologies: ['React.js', 'Next.js', 'TypeScript', 'GSAP', 'React Query'],
    highlighted: true
  },
  {
    id: 'exp2',
    company: 'Digital Solutions Co.',
    role: 'Full Stack Developer',
    duration: 'JAN 2020 - NOV 2021',
    location: 'New York, NY',
    achievements: [
      'Architected microservices handling 1M+ daily requests',
      'Implemented real-time features using WebSocket',
      'Reduced server costs by 35% through optimization',
      'Led team of 3 developers on critical projects'
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'React', 'Docker']
  }
];
