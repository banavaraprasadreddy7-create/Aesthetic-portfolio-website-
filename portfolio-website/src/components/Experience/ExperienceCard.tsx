import { motion } from 'framer-motion';
import type { Experience } from '../../types';
import { fadeInUp } from '../../utils/animations';
import { MapPin, Calendar } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="glass-card rounded-2xl p-4 xs:p-5 sm:p-8 hover:scale-[1.01] sm:hover:scale-[1.02] transition-transform duration-300 border border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-5 sm:mb-6 gap-3">
        <div>
          <h3 className="text-lg xs:text-xl sm:text-2xl font-bold gradient-text mb-1 sm:mb-2">
            {experience.role}
          </h3>
          <p className="text-base sm:text-xl text-white font-semibold">
            {experience.company}
          </p>
        </div>
        
        <div className="flex flex-row flex-wrap md:flex-col gap-3 md:gap-2 mt-2 md:mt-0 md:text-right text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 sm:gap-2 text-gray-400">
            <Calendar className="w-4 h-4 text-primary-400 shrink-0" />
            <span>{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-gray-400">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{experience.location}</span>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <h4 className="text-base xs:text-lg font-semibold text-primary-500 mb-3">
          ✨ Innovation
        </h4>
        <ul className="space-y-2 text-xs xs:text-sm sm:text-base">
          {experience.achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-2.5 xs:gap-3 text-gray-300 leading-relaxed">
              <span className="text-primary-500 mt-0.5">•</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 xs:gap-2">
        {experience.technologies.map((tech, i) => (
          <span
            key={i}
            className="px-2.5 xs:px-3 py-1 rounded-full text-xs xs:text-sm bg-white/5 border border-white/10 text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
