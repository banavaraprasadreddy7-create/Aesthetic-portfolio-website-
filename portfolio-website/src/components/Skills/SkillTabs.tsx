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
    <div className="flex justify-center mb-8 sm:mb-12 max-w-full px-2">
      <div className="glass-card rounded-2xl sm:rounded-full p-1.5 sm:p-2 flex flex-wrap sm:inline-flex items-center justify-center gap-1 sm:gap-2 max-w-full">
        {/* Window Controls - Hidden on small mobile */}
        <div className="hidden md:flex items-center gap-1.5 px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>

        {/* Tabs */}
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              'relative px-2 xs:px-3 sm:px-5 md:px-6 py-1.5 xs:py-2 sm:py-2.5 rounded-xl sm:rounded-full font-mono text-[11px] xs:text-xs sm:text-sm font-medium transition-all duration-300',
              activeCategory === category
                ? 'text-primary-400 font-bold'
                : 'text-gray-400 hover:text-white'
            )}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary-500/20 border border-primary-500/40 rounded-xl sm:rounded-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{category}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
