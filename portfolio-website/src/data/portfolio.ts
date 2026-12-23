export const fullName = 'Bana Vara Prasad Reddy';
export const email = 'banavaraprasadreddy7@gmail.com';
export const github = 'https://github.com/banavaraprasadreddy7-create';

interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  status: string;
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  repository: string;
  demo?: string;
}

export const projects: PortfolioProject[] = [
  {
    id: 'studentpg',
    name: 'StudentPG',
    category: 'Full-stack web application',
    status: 'Local demo',
    image: 'work/studentpg.webp',
    imageAlt: 'StudentPG homepage showing accommodation search and sample room listings',
    summary: 'A student housing marketplace for comparing paying guest accommodation in India.',
    problem: 'Students need to compare the real cost of accommodation and keep track of visit or booking requests across properties.',
    solution: 'The application combines college and city filters, itemized total-cost comparisons, saved quotes and separate dashboards for students, property owners and administrators. The demo catalogue uses fictional listings.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    repository: github + '/pg-booking',
  },
  {
    id: 'transformai',
    name: 'TransformAI',
    category: 'Web application prototype',
    status: 'Prototype',
    image: 'work/transformai.webp',
    imageAlt: 'TransformAI landing page showing the document transformation interface',
    summary: 'An interface for exploring how source documents can become summaries, study materials and other accessible formats.',
    problem: 'Dense source documents are difficult to reuse for audiences with different reading needs.',
    solution: 'The prototype presents a workflow for choosing output formats, previewing sample transformations and reviewing the output. The repository includes a browser demo and Supabase authentication and role definitions.',
    technologies: ['React', 'TypeScript', 'Vite', 'Supabase'],
    repository: github + '/transformAI',
  },
  {
    id: 'portfolio',
    name: 'Cinematic Portfolio',
    category: 'Creative frontend engineering',
    status: 'Implemented',
    image: 'work/portfolio.webp',
    imageAlt: 'Ten violet energy rings around the extruded metallic name Bana Vara Prasad Reddy',
    summary: 'This engineering portfolio opens with a real-time WebGL title sequence and transitions to a responsive, accessible website.',
    problem: 'A cinematic introduction needs to work alongside a professional, quickly navigable portfolio on a range of devices.',
    solution: 'The intro moves from textured VARA lettering through a lightning clip to ten independently animated 3D rings. The full name forms inside the orbit, accompanied by an optional synchronized soundtrack.',
    technologies: ['React', 'Three.js', 'Web Audio', 'GSAP'],
    repository: github + '/Aesthetic-portfolio-website-',
    demo: '#home',
  },
];
