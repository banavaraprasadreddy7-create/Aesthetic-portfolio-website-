import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';

export function About() {
  return (
    <section id="about" className="section-container relative z-10 pt-32">
      <SectionTitle 
        title="About Me" 
        highlight="About"
        subtitle="My journey, mindset, and what drives me"
      />
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold gradient-text mb-4">Dedicated to the Craft</h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            I am a passionate software engineer with an addiction to pushing the boundaries of what is possible. For me, development isn't just about writing code; it's about translating unwavering dedication visually and practically onto the web.
          </p>
          <p className="text-gray-300 leading-relaxed text-lg">
            My goal is to build digital experiences that perform beautifully and look stunning. I thrive in the space where logic meets creativity. Whether it involves crafting fluid animations, optimizing complex logic, or leading projects, I strive for nothing less than excellence.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-96 rounded-2xl overflow-hidden glass-card flex items-center justify-center border border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-blue-500/10 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-dark-950/40" />
          
          <div className="relative z-10 text-center px-4">
            <h3 className="text-4xl md:text-5xl font-bold text-white tracking-widest uppercase mb-2">Relentless</h3>
            <div className="h-1 w-20 bg-primary-500 mx-auto rounded mb-4" />
            <p className="text-gray-400 tracking-[0.2em] uppercase text-sm">Pursuit of Perfection</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
