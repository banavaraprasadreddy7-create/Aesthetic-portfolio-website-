import type { Skill } from '../types';

export const skillsData: Skill[] = [
  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    icon: '⚛️',
    proficiency: 95,
    gradient: 'from-blue-400 to-blue-600',
    description: 'Advanced component architecture'
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    icon: '▲',
    proficiency: 90,
    gradient: 'from-gray-300 to-gray-500'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    icon: 'TS',
    proficiency: 92,
    gradient: 'from-blue-500 to-blue-700'
  },
  {
    id: 'gsap',
    name: 'GSAP',
    category: 'Frontend',
    icon: '🎭',
    proficiency: 88,
    gradient: 'from-green-400 to-green-600'
  },
  {
    id: 'reactquery',
    name: 'React Query',
    category: 'Frontend',
    icon: '🔄',
    proficiency: 85,
    gradient: 'from-red-400 to-red-600'
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    icon: '🟢',
    proficiency: 90,
    gradient: 'from-green-400 to-green-600'
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Backend',
    icon: '🗄️',
    proficiency: 85,
    gradient: 'from-orange-400 to-orange-600'
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Backend',
    icon: '🔥',
    proficiency: 88,
    gradient: 'from-yellow-400 to-orange-500'
  },
  {
    id: 'websocket',
    name: 'WebSocket',
    category: 'Backend',
    icon: '🔌',
    proficiency: 82,
    gradient: 'from-purple-400 to-purple-600'
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    icon: '⚡',
    proficiency: 90,
    gradient: 'from-gray-400 to-gray-600'
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    icon: '📦',
    proficiency: 92,
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Tools',
    icon: '🎨',
    proficiency: 88,
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Tools',
    icon: '🐳',
    proficiency: 80,
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    icon: '💻',
    proficiency: 95,
    gradient: 'from-blue-500 to-blue-700'
  },

  // AI Tools
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'AI Tools',
    icon: '🤖',
    proficiency: 85,
    gradient: 'from-green-300 to-green-500'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'AI Tools',
    icon: '▶️',
    proficiency: 90,
    gradient: 'from-blue-400 to-purple-500'
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Tools',
    icon: '🔮',
    proficiency: 88,
    gradient: 'from-orange-400 to-red-500'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'AI Tools',
    icon: '💎',
    proficiency: 82,
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Tools',
    icon: '💬',
    proficiency: 87,
    gradient: 'from-green-400 to-teal-500'
  }
];
