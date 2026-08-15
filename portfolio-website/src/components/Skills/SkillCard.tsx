import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Skill } from '../../types';
import { fadeInUp } from '../../utils/animations';
import { useRef } from 'react';

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring animations for smooth movement
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 400,
    damping: 30
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 400,
    damping: 30
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    x.set((event.clientX - centerX) / (rect.width / 2));
    y.set((event.clientY - centerY) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Gradient based on ECE skill category
  const gradientMap: Record<string, string> = {
    'Embedded Systems': 'from-blue-500/20 via-indigo-500/20 to-blue-500/20',
    'Electronics': 'from-emerald-500/20 via-teal-500/20 to-emerald-500/20',
    'VLSI / Digital': 'from-purple-500/20 via-indigo-500/20 to-purple-500/20',
    'Software': 'from-orange-500/20 via-amber-500/20 to-orange-500/20'
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      custom={index}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d'
      }}
      whileHover={{ 
        z: 50,
        transition: { duration: 0.3 }
      }}
      className="relative group cursor-pointer"
    >
      {/* Card */}
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        className={`
          relative min-h-[220px] rounded-2xl p-5 
          glass-card
          bg-gradient-to-br ${gradientMap[skill.category] || 'from-primary-500/20 to-transparent'}
          border-2 border-white/10 group-hover:border-primary-500/50
          shadow-2xl shadow-black/50
          preserve-3d
          overflow-hidden
          flex flex-col justify-between
        `}
        style={{
          transform: 'translateZ(20px)'
        }}
      >
        {/* Animated Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        />

        {/* Icon & Name Header */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-2 pt-2">
          <motion.div
            className="text-4xl sm:text-5xl"
            whileHover={{ scale: 1.15, rotate: 10 }}
            transition={{ duration: 0.3 }}
          >
            {skill.icon}
          </motion.div>

          <h3 className="text-white font-bold text-base text-center">
            {skill.name}
          </h3>
        </div>

        {/* Engineering Description */}
        {skill.description && (
          <p className="text-[11px] font-mono text-gray-300 text-center leading-relaxed relative z-10 px-1 py-1">
            {skill.description}
          </p>
        )}

        {/* Proficiency Bar */}
        <div className="relative z-10 w-full bg-white/10 rounded-full h-1.5 overflow-hidden mt-2">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.proficiency}%` }}
            transition={{ duration: 1, delay: index * 0.08 }}
            className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
          />
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl" />
      </motion.div>

      {/* Card Shadow */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/20 to-transparent blur-xl -z-10"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
