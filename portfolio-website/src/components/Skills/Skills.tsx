import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { SkillTabs } from './SkillTabs';
import { SkillCard } from './SkillCard';
import { skillsData } from '../../data/skills';
import type { SkillCategory } from '../../types';
import { staggerContainer } from '../../utils/animations';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Frontend');

  const filteredSkills = skillsData.filter(
    skill => skill.category === activeCategory
  );

  return (
    <section id="skills" className="section-container">
      <SectionTitle 
        title="Technical Skills" 
        highlight="Skills"
        subtitle="Technologies and tools I work with"
      />

      <SkillTabs 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Category Title Background */}
      <div className="relative mb-16">
        <h3 className="text-9xl font-bold text-gray-800/10 text-center select-none">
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
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 perspective-1000"
      >
        {filteredSkills.map((skill, index) => (
          <SkillCard key={skill.id} skill={skill} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
