import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { fullName } from '../../data/portfolio';
import { resume, resumeFilename } from './resume';

export type PortfolioTheme = 'dark' | 'light';

const navigation = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact'],
] as const;

export function PortfolioHeader({ theme, onThemeToggle }: { theme: PortfolioTheme; onThemeToggle: () => void }) {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = Math.min(innerHeight * .35, 240);
      let section = 'home';
      for (const [id] of navigation) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold) section = id;
      }

      if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
        const hash = location.hash.slice(1);
        const anchor = navigation.some(([id]) => id === hash) ? document.getElementById(hash) : null;
        const anchorTop = anchor?.getBoundingClientRect().top ?? -Infinity;
        const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        section = anchorTop >= scrollPadding - 4 && anchorTop < innerHeight ? hash : 'contact';
      }
      setActive(section);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    const observer = new ResizeObserver(schedule);
    const main = document.getElementById('main-content');
    if (main) observer.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    nav.current?.querySelector('a')?.focus({ preventScroll: true });
    const desktop = matchMedia('(min-width: 1100px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false); };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !shell.current?.contains(event.target)) setMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [menuOpen]);

  return (
    <header className="portfolio-header">
      <div className="portfolio-nav-shell" ref={shell} onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          event.preventDefault();
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}>
        <a href="#home" className="portfolio-brand" aria-label={`${fullName}, home`} onClick={() => setMenuOpen(false)}>
          <span className="portfolio-mark" aria-hidden="true"><span /></span>
          <span>VARA</span>
        </a>
        <nav ref={nav} id="main-navigation" className="portfolio-nav" aria-label="Primary" data-open={menuOpen}>
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              document.getElementById(id)?.focus({ preventScroll: true });
              setMenuOpen(false);
            }}>{label}</a>
          ))}
        </nav>
        <div className="portfolio-nav-actions">
          <button className="portfolio-icon-button" type="button" onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a className="portfolio-nav-resume" href={resume} download={resumeFilename} aria-label="Download Resume">
            <ArrowDownToLine size={16} aria-hidden="true" />
            <span className="portfolio-resume-label">Download </span><span>Resume</span>
          </a>
          <button className="portfolio-icon-button portfolio-menu-toggle" type="button" ref={toggle}
            aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
