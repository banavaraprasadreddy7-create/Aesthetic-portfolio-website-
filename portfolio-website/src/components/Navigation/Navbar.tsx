import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../shared/Button';
import { LabModeToggle } from './LabModeToggle';
import { cn } from '../../utils/cn';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Resume', href: '#resume' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' }
];

interface NavbarProps {
  is3DMode?: boolean;
  toggleLabMode?: () => void;
  webGLSupported?: boolean;
}

export function Navbar({ is3DMode = true, toggleLabMode = () => {}, webGLSupported = true }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(15, 23, 42, 0)', 'rgba(15, 23, 42, 0.8)']
  );

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => 
        document.querySelector(item.href)
      );

      const current = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Vara_Prasad_ECE_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-2.5 xs:px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & ECE Workbench Indicator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 xs:gap-2.5 sm:gap-3"
          >
            <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-xs xs:text-sm sm:text-base border border-primary-300/40 shadow-[0_0_15px_rgba(249,115,22,0.3)] shrink-0">
              VP
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-mono font-bold tracking-wider text-white flex items-center gap-1.5">
                ECE LAB WORKBENCH
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block shadow-[0_0_6px_#10b981]" />
              </span>
              <span className="text-[10px] font-mono text-gray-400">
                {is3DMode ? 'MODE: 3D LAB ENGINE' : 'MODE: 2D CLEAN LAB'}
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden md:flex items-center md:gap-3.5 lg:gap-8"
          >
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={cn(
                  'md:text-xs lg:text-sm font-medium transition-colors duration-300 hover:text-primary-500 whitespace-nowrap',
                  activeSection === item.href.slice(1) 
                    ? 'text-primary-500' 
                    : 'text-gray-300'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Mode Switcher, Resume & Mobile Menu Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-1.5 xs:gap-2.5 sm:gap-3"
          >
            <LabModeToggle
              is3DMode={is3DMode}
              onToggle={toggleLabMode}
              webGLSupported={webGLSupported}
            />

            <div className="hidden sm:block">
              <Button icon={Download} variant="secondary" size="sm" onClick={handleResumeDownload}>
                Resume
              </Button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 xs:p-2 rounded-lg bg-dark-900 border border-white/10 text-gray-300 md:hidden hover:text-white shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-950/95 border-b border-white/10 backdrop-blur-xl px-4 py-4 space-y-3"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={cn(
                  'w-full text-left py-2 px-3 rounded-lg text-sm font-mono transition-colors',
                  activeSection === item.href.slice(1)
                    ? 'bg-primary-950 text-primary-400 border border-primary-500/30'
                    : 'text-gray-300 hover:bg-dark-900'
                )}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-2">
              <Button icon={Download} variant="primary" size="sm" className="w-full justify-center" onClick={handleResumeDownload}>
                Resume
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
