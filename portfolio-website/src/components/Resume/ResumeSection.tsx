import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { Button } from '../shared/Button';
import { Download, ExternalLink, FileText, CheckCircle2, Award, Cpu, Eye, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';

export function ResumeSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Subtle, pleasant 3D tilt tracking for mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Gentle springs for calm, non-irritating 3D tilt
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 30
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 30
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Vara_Prasad_ECE_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenPdf = () => {
    window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="resume" className="section-container relative z-10 pt-8 sm:pt-16 md:pt-20">
      <SectionTitle
        title="Engineering Resume"
        highlight="Resume"
        subtitle="Official Curriculum Vitae covering electronics engineering, embedded systems, and academic credentials"
        icLabel="IC_CREDENTIALS_DATASHEET_PDF"
      />

      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
        {/* Left Column: Interactive 3D Document Sheet Card */}
        <div 
          className="lg:col-span-7 perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          ref={cardRef}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d'
            }}
            className="glass-card rounded-2xl border border-primary-500/30 p-4 xs:p-6 sm:p-7 shadow-2xl relative group transition-all duration-300 hover:border-primary-500/60"
          >
            {/* Subtle gentle background ambient glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/10 via-cyan-500/10 to-primary-500/10 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Document Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 relative z-10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="text-[10px] xs:text-[11px] font-mono text-gray-400 ml-2 truncate">
                  VARA_PRASAD_ECE_RESUME.PDF
                </span>
              </div>
              <span className="text-[9px] xs:text-[10px] font-mono px-2 py-0.5 rounded bg-primary-950/80 border border-primary-500/40 text-primary-400 font-semibold shrink-0">
                100 KB • VERIFIED
              </span>
            </div>

            {/* Document Body Preview Presentation */}
            <div className="space-y-4 relative z-10 font-sans">
              {/* Profile Card Summary */}
              <div className="p-3.5 xs:p-4 rounded-xl bg-dark-950/80 border border-white/10">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white tracking-wide">
                      Bana Varaprasad Reddy
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-primary-400 font-medium">
                      Electronics &amp; Embedded Systems Engineer
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-primary-400 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-[11px] xs:text-xs text-gray-300 font-sans leading-relaxed mt-2">
                  Specialized in microcontrollers (ESP32-S3, STM32), digital logic design, circuit schematics, FreeRTOS firmware, and sensor signal acquisition.
                </p>
              </div>

              {/* Core Competencies Quick Summary Grid */}
              <div className="grid grid-cols-2 gap-2 text-[10px] xs:text-[11px] font-mono">
                <div className="p-2.5 rounded-lg bg-dark-900/80 border border-white/5 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="text-gray-300 truncate">Embedded C / C++</span>
                </div>
                <div className="p-2.5 rounded-lg bg-dark-900/80 border border-white/5 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span className="text-gray-300 truncate">PCB &amp; Hardware Design</span>
                </div>
                <div className="p-2.5 rounded-lg bg-dark-900/80 border border-white/5 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-gray-300 truncate">FreeRTOS &amp; IoT Nodes</span>
                </div>
                <div className="p-2.5 rounded-lg bg-dark-900/80 border border-white/5 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="text-gray-300 truncate">Signal Analysis &amp; DSO</span>
                </div>
              </div>

              {/* Verified Document Footer Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] xs:text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  DOCUMENT READY FOR REVIEW
                </span>
                <button
                  onClick={() => setIsPreviewOpen(true)}
                  className="text-primary-400 hover:text-primary-300 underline underline-offset-4 flex items-center gap-1 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Actions & Details */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
          <div className="space-y-2">
            <span className="text-[10px] xs:text-xs font-mono text-primary-400 uppercase tracking-widest block font-semibold">
              CURRICULUM VITAE
            </span>
            <h3 className="text-xl xs:text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Comprehensive Hardware &amp; Firmware Profile
            </h3>
            <p className="text-xs xs:text-sm text-gray-300 font-sans leading-relaxed">
              My resume provides an in-depth breakdown of practical laboratory projects, academic coursework, technical skills, and research achievements. Available in clean, ATS-optimized PDF format.
            </p>
          </div>

          {/* Key Checklist Badges */}
          <div className="space-y-2 text-xs font-mono text-gray-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full academic credentials &amp; ECE degree information</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Embedded firmware, robotics &amp; PCB project details</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Professional experience &amp; research accomplishments</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col xs:flex-row gap-3 pt-2">
            <Button
              variant="primary"
              size="md"
              icon={Download}
              onClick={handleDownload}
              className="w-full xs:w-auto justify-center"
            >
              Download PDF
            </Button>

            <Button
              variant="secondary"
              size="md"
              icon={ExternalLink}
              onClick={handleOpenPdf}
              className="w-full xs:w-auto justify-center"
            >
              Open in Tab
            </Button>
          </div>
        </div>
      </div>

      {/* Pleasant Lightbox Preview Modal */}
      {isPreviewOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 xs:p-4 sm:p-6 bg-dark-950/85 backdrop-blur-md"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div 
            className="glass-card max-w-4xl w-full h-[85vh] rounded-2xl border border-primary-500/40 shadow-2xl relative flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-3 xs:p-4 border-b border-white/10 bg-dark-950/90">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-400" />
                <span className="text-xs xs:text-sm font-mono text-white font-bold truncate">
                  Vara_Prasad_ECE_Resume.pdf
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownload}
                  className="px-2.5 py-1 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Download</span>
                </button>
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs font-mono transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="flex-1 w-full h-full bg-dark-900 relative">
              <iframe
                src="/resume.pdf"
                title="Vara Prasad ECE Resume"
                className="w-full h-full border-none"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
