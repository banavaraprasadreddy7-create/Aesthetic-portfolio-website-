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
    <div className="w-full overflow-hidden bg-dark-900/50 backdrop-blur-sm py-6 border-y border-primary-500/20">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -50 * words.length]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 40,
            ease: "linear"
          }
        }}
      >
        {[...words, ...words].map((word, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="text-2xl font-bold text-gray-400 tracking-wider">
              {word}
            </span>
            <span className="text-primary-500 mx-8">◆</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
