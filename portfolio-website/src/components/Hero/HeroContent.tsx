import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, letterAnimation } from '../../utils/animations';
import { Button } from '../shared/Button';

export function HeroContent() {
  const name = "vara prasad";
  const tagline = "THE HUMAN BEHIND THE CODE";
  const description = "Crafting Digital Experiences with Soul.";

  // Split description for gradient effect
  const descriptionWords = description.split(' ');

  return (
    <div className="section-container text-center">
      {/* Professional Image with Gradient Overlay */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-12"
      >
        {/* Placeholder for image - replace with actual image */}
        <div className="relative w-full h-full rounded-full overflow-hidden">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/50 via-transparent to-blue-500/50 z-10" />

          {/* Background glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-blue-500 blur-2xl opacity-50 animate-pulse" />

          {/* Image container */}
          <div className="relative w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white text-6xl font-bold">
            VP
          </div>
        </div>
      </motion.div>

      {/* Hi I'm Text */}
      <motion.p
        variants={fadeIn}
        initial="initial"
        animate="animate"
        className="text-primary-500 text-sm md:text-base tracking-widest uppercase mb-4 font-semibold"
      >
        HI I'M
      </motion.p>

      {/* Name with Letter Animation */}
      <motion.h1
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 overflow-hidden"
      >
        {name.split('').map((char, index) => (
          <motion.span
            key={index}
            variants={letterAnimation}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="text-gray-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-8"
      >
        {tagline}
      </motion.p>

      {/* Description with Gradient Words */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12"
      >
        {descriptionWords.map((word, index) => {
          const isExperiences = word === 'Experiences';
          const isSoul = word.includes('Soul');

          return (
            <span
              key={index}
              className={
                isExperiences
                  ? 'bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent'
                  : isSoul
                    ? 'bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent'
                    : ''
              }
            >
              {word}{' '}
            </span>
          );
        })}
      </motion.h2>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button variant="primary" size="lg">
          View My Work
        </Button>
        <Button variant="secondary" size="lg">
          Get In Touch
        </Button>
      </motion.div>
    </div>
  );
}
