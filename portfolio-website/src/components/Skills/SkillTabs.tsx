import { motion } from 'framer-motion';
import type { SkillCategory } from '../../types';
import { cn } from '../../utils/cn';

const categories: SkillCategory[] = ['Embedded Systems', 'Electronics', 'VLSI / Digital', 'Software'];

interface SkillTabsProps {
  activeCategory: SkillCategory;
  setActiveCategory: (category: SkillCategory) => void;
}

export function SkillTabs({ activeCategory, setActiveCategory }: SkillTabsProps) {
  return (
    <div className="flex justify-center mb-16">
      <div className="glass-card rounded-full p-2 inline-flex gap-2">
        {/* Window Controls */}
        <div className="flex items-center gap-2 px-4">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>

        {/* Tabs */}
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              'relative px-6 py-3 rounded-full font-medium transition-all duration-300',
              activeCategory === category
                ? 'text-primary-500'
                : 'text-gray-400 hover:text-white'
            )}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white/10 rounded-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
