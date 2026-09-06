import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, letterAnimation } from '../../utils/animations';
import { Button } from '../shared/Button';
import { PCB3DScene } from './PCB3DScene';
import { PCB2DCard } from './PCB2DCard';

interface HeroContentProps {
  is3DMode?: boolean;
}

export function HeroContent({ is3DMode = true }: HeroContentProps) {
  const name = "vara prasad";
  const tagline = "THE HUMAN BEHIND THE CODE";
  const description = "Crafting Digital Experiences with Soul.";

  // Split description for gradient effect
  const descriptionWords = description.split(' ');

  return (
    <div className="section-container text-center pt-8">
      {/* ECE Engineering Workstation Datasheet Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-full bg-dark-900/90 border border-primary-500/40 text-[11px] sm:text-xs font-mono text-primary-400 mb-6 sm:mb-8 shadow-lg shadow-primary-500/10 max-w-full"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="tracking-wider sm:tracking-widest uppercase font-semibold text-center">ECE &amp; EMBEDDED SYSTEMS ENGINEER</span>
        <span className="text-gray-500 hidden sm:inline">|</span>
        <span className="text-cyan-400 font-mono text-[10px] sm:text-[11px] hidden xs:inline">HARDWARE LAB</span>
      </motion.div>

      {/* Hero Layout Grid */}
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
        {/* Left Column: Avatar & Text */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Avatar Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto lg:mx-0 mb-6 group"
          >
            {/* PCB Outer Trace Ring */}
            <div className="absolute -inset-2.5 sm:-inset-3 rounded-full border border-primary-500/30 border-dashed animate-[spin_60s_linear_infinite] pointer-events-none" />

            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary-500/40 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/40 via-transparent to-blue-500/40 z-10" />
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-blue-500 blur-2xl opacity-50 animate-pulse" />
              <div className="relative w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white text-3xl sm:text-4xl md:text-5xl font-bold">
                VP
              </div>
            </div>

            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-24 bg-dark-950 border border-primary-500/40 text-primary-400 text-[9px] sm:text-[10px] font-mono px-2.5 sm:px-3 py-0.5 rounded-full z-20 shadow-md whitespace-nowrap">
              ESP32-S3 • 240MHz
            </div>
          </motion.div>

          {/* Hi I'm Text */}
          <motion.p
            variants={fadeIn}
            initial="initial"
            animate="animate"
            className="text-primary-500 text-xs sm:text-sm tracking-widest uppercase mb-2 font-semibold"
          >
            HI I'M
          </motion.p>

          {/* Name with Letter Animation */}
          <motion.h1
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 tracking-tight"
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
            className="text-gray-400 text-[10px] sm:text-xs md:text-sm tracking-[0.14em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6"
          >
            {tagline}
          </motion.p>

          {/* Description */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8"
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
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8 lg:mb-0"
          >
            <Button
              variant="primary" 
              size="lg"
              className="w-full sm:w-auto justify-center"
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button
              variant="secondary" 
              size="lg"
              className="w-full sm:w-auto justify-center"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </motion.div>
        </div>

        {/* Right Column: 3D or 2D Interactive PCB Workbench Panel */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="glass-card p-4 rounded-2xl border border-primary-500/30 relative overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2 px-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="text-xs font-mono text-gray-400 ml-2">
                  {is3DMode ? '3D_PCB_MODEL.OBJ' : '2D_PCB_SCHEMATIC.SVG'}
                </span>
              </div>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  is3DMode
                    ? 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30'
                    : 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30'
                }`}
              >
                {is3DMode ? 'INTERACTIVE 3D' : '2D CLEAN MODE'}
              </span>
            </div>

            {/* 3D or 2D Hardware Container */}
            {is3DMode ? <PCB3DScene /> : <PCB2DCard />}

            <div className="text-center text-[10px] xs:text-[11px] font-mono text-gray-400 pt-2 border-t border-white/10 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
              <span className="text-primary-400">💡 Tip:</span>{' '}
              <span>
                {is3DMode
                  ? 'Click & drag to rotate 3D hardware board • Hover ICs for details'
                  : 'Clean 2D schematic active • Toggle 3D LAB MODE in top navbar'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

