import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Experience } from './components/Experience/Experience';
import { ResumeSection } from './components/Resume/ResumeSection';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/shared/Footer';
import { ScrollingBanner } from './components/shared/ScrollingBanner';
import { ECEBackgroundCanvas } from './components/shared/ECEBackgroundCanvas';
import { useScrollProgress } from './hooks/useScrollAnimation';
import { useLabMode } from './hooks/useLabMode';
import { motion, useScroll } from 'framer-motion';
import { lazy, Suspense } from 'react';

const ECEFloating3DComponentsBackground = lazy(() =>
  import('./components/shared/ECEFloating3DComponentsBackground').then(m => ({ default: m.ECEFloating3DComponentsBackground }))
);
const InteractivePCBWorkbench = lazy(() =>
  import('./components/shared/InteractivePCBWorkbench').then(m => ({ default: m.InteractivePCBWorkbench }))
);
const OscilloscopeVisualizer = lazy(() =>
  import('./components/shared/OscilloscopeVisualizer').then(m => ({ default: m.OscilloscopeVisualizer }))
);
const ECEProjectsSection = lazy(() =>
  import('./components/Projects/ECEProjectsSection').then(m => ({ default: m.ECEProjectsSection }))
);

function App() {
  useScrollProgress();
  const { scrollYProgress } = useScroll();
  const { is3DMode, toggleLabMode, webGLSupported } = useLabMode();

  return (
    <div className="relative min-h-screen text-white z-0 bg-dark-950">
      {/* 3D Floating ECE Electronic Components in 3D Mode */}
      {is3DMode ? (
        <Suspense fallback={<ECEBackgroundCanvas />}>
          <ECEFloating3DComponentsBackground />
        </Suspense>
      ) : (
        <ECEBackgroundCanvas />
      )}
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-purple-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <Navbar
        is3DMode={is3DMode}
        toggleLabMode={toggleLabMode}
        webGLSupported={webGLSupported}
      />
      <Hero is3DMode={is3DMode} />
      
      {/* Interactive Hardware PCB Workbench & Oscilloscope Section */}
      <div className="section-container pt-4 pb-12 space-y-8">
        <Suspense fallback={
          <div className="glass-card rounded-2xl p-8 text-center text-xs font-mono text-gray-400">
            LOADING ECE WORKBENCH...
          </div>
        }>
          <InteractivePCBWorkbench />
          <OscilloscopeVisualizer />
        </Suspense>
      </div>

      <About />
      <Suspense fallback={
        <div className="glass-card rounded-2xl p-8 text-center text-xs font-mono text-gray-400">
          LOADING PROJECTS...
        </div>
      }>
        <ECEProjectsSection />
      </Suspense>
      <Experience />
      <ResumeSection />
      <Skills />
      <ScrollingBanner />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
