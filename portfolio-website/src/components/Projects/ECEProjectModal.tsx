import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, GitBranch, Cpu, Activity, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ECEProject } from '../../data/projects';

interface ECEProjectModalProps {
  project: ECEProject | null;
  onClose: () => void;
}

export function ECEProjectModal({ project, onClose }: ECEProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-dark-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="glass-card w-full max-w-4xl rounded-2xl border border-primary-500/40 p-3.5 xs:p-5 sm:p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-4 sm:mb-6 gap-3">
          <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="text-2xl xs:text-3xl sm:text-4xl shrink-0">{project.image}</span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                <span className="text-[9px] sm:text-xs font-mono px-2 sm:px-2.5 py-0.5 rounded bg-primary-950/80 border border-primary-500/40 text-primary-400 font-semibold uppercase">
                  {project.category}
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  VERIFIED HARDWARE
                </span>
              </div>
              <h3 className="text-base xs:text-lg sm:text-2xl md:text-3xl font-bold text-white break-words">{project.title}</h3>
              <p className="text-xs sm:text-sm font-mono text-gray-400">{project.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full bg-dark-900 border border-white/10 text-gray-400 hover:text-white hover:bg-dark-800 transition-colors shrink-0"
            aria-label="Close project modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Modal Content Grid */}
        <div className="space-y-6 text-left">
          {/* Signal Flow Block Diagram */}
          <div>
            <span className="text-xs font-mono text-primary-400 uppercase tracking-widest block mb-3 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              SYSTEM ARCHITECTURE &amp; SIGNAL FLOW
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 bg-dark-900/80 p-4 rounded-xl border border-white/5">
              {project.blockDiagram.map((block, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-dark-950 border border-white/5 relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono text-primary-400">STEP 0{idx + 1}</span>
                    {idx < project.blockDiagram.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-gray-500 hidden md:block" />
                    )}
                  </div>
                  <h5 className="font-bold text-xs text-white mb-0.5">{block.step}</h5>
                  <p className="text-[10px] font-mono text-gray-400">{block.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Problem & Objective */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5">
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest block mb-2 font-bold">
                ⚠️ PROBLEM STATEMENT
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">{project.problem}</p>
            </div>
            <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2 font-bold">
                🎯 PROJECT OBJECTIVE
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">{project.objective}</p>
            </div>
          </div>

          {/* Hardware Components List */}
          <div>
            <span className="text-xs font-mono text-primary-400 uppercase tracking-widest block mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-primary-400" />
              HARDWARE BILL OF MATERIALS (BOM)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.components.map((comp, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-dark-900/90 border border-white/5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{comp.icon}</span>
                    <div>
                      <h5 className="text-xs font-bold text-white">{comp.name}</h5>
                      <span className="text-[10px] font-mono text-gray-400">{comp.role}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary-950 text-primary-400 border border-primary-500/30">
                    {comp.voltage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contribution & Working Principle */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2 font-bold flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" />
                MY CONTRIBUTION &amp; ENGINEERING ROLE
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">{project.contribution}</p>
            </div>

            <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-2 font-bold">
                🔬 WORKING PRINCIPLE &amp; ALGORITHM
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">{project.workingPrinciple}</p>
            </div>
          </div>

          {/* Results & Measured Metrics */}
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              VERIFIED RESULTS &amp; PERFORMANCE METRICS
            </span>
            <p className="text-sm text-emerald-200 font-sans font-medium">{project.results}</p>
          </div>

          {/* Future Improvements */}
          <div>
            <span className="text-xs font-mono text-primary-400 uppercase tracking-widest block mb-2 font-bold">
              🚀 FUTURE HARDWARE IMPROVEMENTS
            </span>
            <ul className="space-y-1.5">
              {project.futureImprovements.map((imp, idx) => (
                <li key={idx} className="text-xs font-mono text-gray-300 flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Badges & Links */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-white/10 gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span key={tech} className="text-[10px] font-mono px-2.5 py-1 rounded bg-dark-900 text-gray-300 border border-white/10">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-end">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-dark-900 hover:bg-dark-800 text-white text-xs font-mono flex items-center justify-center gap-2 border border-white/10 transition-colors w-full xs:w-auto"
                >
                  <GitBranch className="w-4 h-4 text-primary-400" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-md transition-colors w-full xs:w-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Project Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
