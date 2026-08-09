import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  highlight?: string; // word to highlight with gradient
}

export function SectionTitle({ title, subtitle, highlight }: SectionTitleProps) {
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
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
