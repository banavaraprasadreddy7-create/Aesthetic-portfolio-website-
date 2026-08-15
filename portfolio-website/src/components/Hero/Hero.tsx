import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroContent } from './HeroContent';
import { ScrollIndicator } from './ScrollIndicator';
import { useRef } from 'react';

interface HeroProps {
  is3DMode?: boolean;
}

export function Hero({ is3DMode }: HeroProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 w-full"
      >
        <HeroContent is3DMode={is3DMode} />
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
