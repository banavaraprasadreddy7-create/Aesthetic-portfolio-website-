import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';

export function About() {
  return (
    <section id="about" className="section-container relative z-10 pt-8 sm:pt-16 md:pt-24">
      <SectionTitle 
        title="About Me" 
        highlight="About"
        subtitle="My engineering mindset, hardware-software passion, and drive for innovation"
      />
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-4 xs:p-6 sm:p-8 rounded-2xl"
        >
          <h3 className="text-lg xs:text-xl sm:text-2xl font-bold gradient-text mb-2.5 sm:mb-4">Dedicated to the Craft</h3>
          <p className="text-gray-300 leading-relaxed text-xs xs:text-sm sm:text-base md:text-lg mb-3 xs:mb-4 sm:mb-6 font-sans">
            I am a passionate electronics and embedded systems engineer with a relentless dedication to pushing the frontiers of hardware and software integration. For me, development isn't just about writing code; it's about translating unwavering dedication visually and practically from the PCB trace to the web.
          </p>
          <p className="text-gray-300 leading-relaxed text-xs xs:text-sm sm:text-base md:text-lg font-sans">
            My goal is to build intelligent embedded systems and responsive digital experiences that perform beautifully and look stunning. I thrive in the space where logic meets creativity. Whether it involves optimizing firmware, designing circuit schematics, or leading projects, I strive for nothing less than excellence.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-56 xs:h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden glass-card flex items-center justify-center border border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-blue-500/10 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-dark-950/40" />
          
          <div className="relative z-10 text-center px-4">
            <h3 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-widest uppercase mb-2">Relentless</h3>
            <div className="h-1 w-16 sm:w-20 bg-primary-500 mx-auto rounded mb-3 sm:mb-4" />
            <p className="text-gray-400 tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[11px] xs:text-xs sm:text-sm">Pursuit of Perfection</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
