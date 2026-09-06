import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { SkillTabs } from './SkillTabs';
import { SkillCard } from './SkillCard';
import { skillsData } from '../../data/skills';
import type { SkillCategory } from '../../types';
import { staggerContainer } from '../../utils/animations';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Embedded Systems');

  const filteredSkills = skillsData.filter(
    skill => skill.category === activeCategory
  );

  return (
    <section id="skills" className="section-container">
      <SectionTitle 
        title="Technical ECE Skills" 
        highlight="ECE Skills"
        subtitle="Microcontrollers, circuit analysis, PCB layout, VLSI digital logic, and software stacks"
        icLabel="IC_TECHNICAL_SKILLS_MATRIX"
      />

      <SkillTabs 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Category Title Background - Responsive size and overflow hidden */}
      <div className="relative mb-8 sm:mb-12 overflow-hidden">
        <h3 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-gray-800/10 text-center select-none truncate px-4">
          {activeCategory}
        </h3>
      </div>

      {/* Skills Grid */}
      <motion.div
        key={activeCategory}
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 perspective-1000"
      >
        {filteredSkills.map((skill, index) => (
          <SkillCard key={skill.id} skill={skill} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
