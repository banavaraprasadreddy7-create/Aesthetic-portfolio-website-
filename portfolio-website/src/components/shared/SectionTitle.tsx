import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import { Cpu } from 'lucide-react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  highlight?: string; // word to highlight with gradient
  icLabel?: string;
}

export function SectionTitle({ title, subtitle, highlight, icLabel }: SectionTitleProps) {
  const renderTitle = () => {
    if (!highlight) return title;
    
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="text-center mb-8 sm:mb-12 md:mb-16 relative px-2"
    >
      {/* IC Datasheet Header Badge */}
      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-md bg-dark-900/80 border border-primary-500/30 text-primary-400 text-[10px] sm:text-xs font-mono mb-2 sm:mb-3 tracking-widest uppercase max-w-[90vw] truncate">
        <Cpu className="w-3.5 h-3.5 text-primary-400 shrink-0" />
        <span className="truncate">{icLabel || `IC_${title.replace(/\s+/g, '_').toUpperCase()}_PINOUT`}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1 shrink-0" />
      </div>

      <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2.5 sm:mb-4 tracking-tight">
        {renderTitle()}
      </h2>

      {subtitle && (
        <p className="text-gray-400 text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto font-sans leading-relaxed px-1">
          {subtitle}
        </p>
      )}

      {/* PCB Trace Divider */}
      <div className="w-32 sm:w-48 h-[1px] mx-auto mt-4 sm:mt-6 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent relative">
        <div className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-primary-500 border border-dark-950" />
      </div>
    </motion.div>
  );
}

