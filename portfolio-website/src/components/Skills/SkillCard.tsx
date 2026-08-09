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

  // Gradient based on skill category
  const gradientMap: Record<string, string> = {
    'Frontend': 'from-blue-500/20 via-purple-500/20 to-blue-500/20',
    'Backend': 'from-orange-500/20 via-red-500/20 to-orange-500/20',
    'Tools': 'from-green-500/20 via-teal-500/20 to-green-500/20',
    'AI Tools': 'from-purple-500/20 via-pink-500/20 to-purple-500/20'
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
          relative h-48 rounded-2xl p-6 
          glass-card
          bg-gradient-to-br ${gradientMap[skill.category]}
          border-2 border-white/10
          shadow-2xl shadow-black/50
          preserve-3d
          overflow-hidden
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

        {/* Icon */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4">
          <motion.div
            className="text-6xl"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            {skill.icon}
          </motion.div>

          {/* Name */}
          <h3 className="text-white font-semibold text-lg text-center">
            {skill.name}
          </h3>

          {/* Proficiency Bar */}
          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.proficiency}%` }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
            />
          </div>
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
