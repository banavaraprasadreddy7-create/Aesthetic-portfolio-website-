import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { eceProjectsData, type ECEProject } from '../../data/projects';
import { ECEProjectModal } from './ECEProjectModal';
import { Cpu, GitBranch, ChevronRight } from 'lucide-react';
import { staggerContainer, fadeInUp } from '../../utils/animations';

export function ECEProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ECEProject | null>(null);

  return (
    <section id="projects" className="section-container relative z-10 pt-20">
      <SectionTitle
        title="Featured ECE Projects"
        highlight="ECE Projects"
        subtitle="Embedded hardware, microcontrollers, IoT nodes, and FPGA digital logic design"
        icLabel="IC_HARDWARE_PROJECTS_ARRAY"
      />

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        {eceProjectsData.map((project) => (
          <motion.div
            key={project.id}
            variants={fadeInUp}
            className="glass-card rounded-2xl p-8 border border-primary-500/40 flex flex-col justify-between group hover:border-primary-500/80 transition-all duration-300 relative overflow-hidden shadow-2xl"
          >
            {/* Top Chip Header Bar */}
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-3 rounded-2xl bg-dark-900 border border-white/10 group-hover:scale-110 transition-transform">
                    {project.image}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary-950/80 border border-primary-500/40 text-primary-400 font-semibold uppercase">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                        FEATURED HARDWARE BUILD
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-dark-900 hover:bg-dark-800 text-gray-300 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-2 transition-colors self-end sm:self-auto"
                  >
                    <GitBranch className="w-4 h-4 text-primary-400" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <p className="text-sm font-mono text-gray-300 mb-6 leading-relaxed">
                {project.subtitle}
              </p>

              {/* Hardware Component Chips Grid */}
              <div className="mb-6">
                <span className="text-xs font-mono text-primary-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-primary-400" />
                  INTEGRATED HARDWARE MODULES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.components.map((comp, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-dark-900/90 border border-white/5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{comp.icon}</span>
                        <div>
                          <h4 className="text-xs font-bold text-white">{comp.name}</h4>
                          <p className="text-[10px] font-mono text-gray-400">{comp.role}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-primary-400 bg-primary-950 px-2 py-0.5 rounded border border-primary-500/30">
                        {comp.voltage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Action Controls */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-mono text-gray-400">
                Click to inspect problem, algorithm formulas, pin mappings &amp; working principle.
              </p>
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-500/20"
              >
                <span>INSPECT FULL DATASHEET &amp; ARCHITECTURE</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <ECEProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
