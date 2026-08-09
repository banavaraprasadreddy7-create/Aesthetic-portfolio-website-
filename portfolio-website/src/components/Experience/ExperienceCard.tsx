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
      className="glass-card rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold gradient-text mb-2">
            {experience.role}
          </h3>
          <p className="text-xl text-white font-semibold">
            {experience.company}
          </p>
        </div>
        
        <div className="flex flex-col gap-2 mt-4 md:mt-0 md:text-right">
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{experience.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{experience.location}</span>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-primary-500 mb-3">
          ✨ Innovation
        </h4>
        <ul className="space-y-2">
          {experience.achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300">
              <span className="text-primary-500 mt-1">•</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {experience.technologies.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
