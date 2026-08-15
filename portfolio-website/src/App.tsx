import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { ECEProjectsSection } from './components/Projects/ECEProjectsSection';
import { Skills } from './components/Skills/Skills';
import { Experience } from './components/Experience/Experience';
import { Contact } from './components/Contact/Contact';
import { ScrollingBanner } from './components/shared/ScrollingBanner';
import { ECEBackgroundCanvas } from './components/shared/ECEBackgroundCanvas';
import { ECEFloating3DComponentsBackground } from './components/shared/ECEFloating3DComponentsBackground';
import { InteractivePCBWorkbench } from './components/shared/InteractivePCBWorkbench';
import { OscilloscopeVisualizer } from './components/shared/OscilloscopeVisualizer';
import { useScrollProgress } from './hooks/useScrollAnimation';
import { useLabMode } from './hooks/useLabMode';
import { motion, useScroll } from 'framer-motion';

function App() {
  useScrollProgress();
  const { scrollYProgress } = useScroll();
  const { is3DMode, toggleLabMode, webGLSupported } = useLabMode();

  return (
    <div className="relative min-h-screen text-white z-0 bg-dark-950">
      {/* 3D Floating ECE Electronic Components in 3D Mode */}
      {is3DMode ? (
        <ECEFloating3DComponentsBackground />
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
        <InteractivePCBWorkbench />
        <OscilloscopeVisualizer />
      </div>

      <About />
      <ECEProjectsSection />
      <Experience />
      <Skills />
      <ScrollingBanner />
      <Contact />
      
      {/* Add more sections as needed */}
    </div>
  );
}

export default App;
