import { motion } from 'framer-motion';

const words = [
  'ELABORATE',
  'EXCELLENCE',
  'INNOVATION',
  'PRECISION',
  'TRUST',
  'COLLABORATE',
  'EXCELLENCE'
];

export function ScrollingBanner() {
  return (
    <div className="w-full overflow-hidden bg-dark-900/50 backdrop-blur-sm py-4 sm:py-6 border-y border-primary-500/20">
      <motion.div
        className="flex whitespace-nowrap w-max"
        animate={{
          x: ['0%', '-50%']
        }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear"
        }}
      >
        {[...words, ...words].map((word, index) => (
          <div key={index} className="flex items-center mx-4 sm:mx-8">
            <span className="text-lg sm:text-2xl font-bold text-gray-400 tracking-wider font-mono">
              {word}
            </span>
            <span className="text-primary-500 mx-4 sm:mx-8 text-xs sm:text-base">◆</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
