import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Experience } from './components/Experience/Experience';
import { Contact } from './components/Contact/Contact';
import { ScrollingBanner } from './components/shared/ScrollingBanner';
import { useScrollProgress } from './hooks/useScrollAnimation';
import { motion, useScroll } from 'framer-motion';
import bgVid from './assets/bgvid.mp4';

function App() {
  useScrollProgress();
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen text-white z-0">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-[-15] pointer-events-none"
      >
        <source src={bgVid} type="video/mp4" />
      </video>
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-dark-950/80 z-[-10] pointer-events-none fixed" />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-purple-500 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <ScrollingBanner />
      <Contact />
      
      {/* Add more sections as needed */}
    </div>
  );
}

export default App;
