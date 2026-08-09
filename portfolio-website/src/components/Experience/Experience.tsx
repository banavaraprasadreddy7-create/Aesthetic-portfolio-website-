import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { ExperienceCard } from './ExperienceCard';
import { experienceData } from '../../data/experience';
import { staggerContainer } from '../../utils/animations';

export function Experience() {
  return (
    <section id="experience" className="section-container">
      <SectionTitle 
        title="Work Experience" 
        highlight="Experience"
        subtitle="My professional journey and achievements"
      />

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="max-w-5xl mx-auto space-y-8"
      >
        {experienceData.map((exp, index) => (
          <ExperienceCard key={exp.id} experience={exp} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
