import {
  ArrowDownToLine, ArrowUp, ArrowUpRight, Binary, Blocks, ChevronDown,
  CircuitBoard, Code2, Cpu, GraduationCap, Mail, Play, Terminal,
} from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { siC, siPython, siReact, siTypescript, siGit, siVite } from 'simple-icons';
import { Entrance } from './components/Entrance/Entrance';
import { rememberEntrance, shouldPlayEntrance } from './components/Entrance/preferences';
import { ContactForm } from './components/Contact/ContactForm';
import { PortfolioHeader, type PortfolioTheme } from './components/Homepage/PortfolioHeader';
import { GitHubIcon, PortfolioHero } from './components/Homepage/PortfolioHero';
import { resume, resumeFilename } from './components/Homepage/resume';
import { email, fullName, github, projects } from './data/portfolio';
import './components/Homepage/homepage.css';

const asset = import.meta.env.BASE_URL;
const themeKey = 'portfolio-color-theme';

const groups = [
  { title: 'Programming', icon: Code2, skills: [
    { name: 'C', level: 'Learning', icon: siC }, { name: 'Python', level: 'Learning', icon: siPython },
  ] },
  { title: 'Embedded & electronics', icon: Cpu, skills: [
    { name: 'Digital electronics', level: 'Learning', icon: Binary }, { name: 'Microcontrollers', level: 'Learning', icon: CircuitBoard },
  ] },
  { title: 'Software development', icon: Blocks, skills: [
    { name: 'React', level: 'Practiced', icon: siReact }, { name: 'TypeScript', level: 'Practiced', icon: siTypescript },
  ] },
  { title: 'Development tools', icon: Terminal, skills: [
    { name: 'Git', level: 'Practiced', icon: siGit }, { name: 'Vite', level: 'Practiced', icon: siVite },
  ] },
];

function SectionHeading({ label, title, id }: { label: string; title: string; id: string }) {
  return <div className="section-heading"><p className="overline">{label}</p><h2 id={id}>{title}</h2></div>;
}

function About() {
  return (
    <section className="section-wrap content-section about-grid" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div>
        <SectionHeading label="About" title="From circuits to software." id="about-heading" />
        <div className="body-copy">
          <p>I’m pursuing a B.Tech in Electronics and Communication Engineering at Vignan’s Lara Institute of Technology and Science. Embedded software interests me because it connects the code I write with what a device actually does.</p>
          <p>I’m learning C, Python and the fundamentals of microcontrollers. My web projects give me a different way to practice the same skills I value in electronics, from breaking down an unfamiliar problem to testing the pieces as they come together.</p>
        </div>
      </div>
      <aside className="focus-panel" aria-label="Engineering interests">
        <div><CircuitBoard size={20} aria-hidden="true" /><span>Embedded software <small>Microcontrollers and firmware</small></span></div>
        <div><Binary size={20} aria-hidden="true" /><span>Electronics <small>Digital logic and circuit analysis</small></span></div>
        <div><Code2 size={20} aria-hidden="true" /><span>Software development <small>Web applications and prototyping</small></span></div>
      </aside>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-wrap content-section" id="skills" tabIndex={-1} aria-labelledby="skills-heading">
      <SectionHeading label="Skills" title="Technical toolkit." id="skills-heading" />
      <div className="skill-grid">
        {groups.map(({ title, icon: Icon, skills }) => (
          <article className="skill-card" key={title}>
            <h3><Icon size={20} aria-hidden="true" />{title}</h3>
            <ul>{skills.map(({ name, level, icon }) => (
              <li key={name}>
                {'path' in icon
                  ? <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
                  : (() => { const SkillIcon = icon; return <SkillIcon size={16} aria-hidden="true" />; })()}
                <span>{name}</span><small>{level}</small>
              </li>
            ))}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-wrap content-section" id="projects" tabIndex={-1} aria-labelledby="projects-heading">
      <SectionHeading label="Projects" title="Selected work." id="projects-heading" />
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image"><img src={asset + project.image} width="960" height="540" alt={project.imageAlt} loading="lazy" decoding="async" /></div>
            <div className="project-body">
              <div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="technology-list" aria-label="Technologies">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              <details className="project-details">
                <summary>Case study <span className="sr-only">for {project.name}</span><ChevronDown size={17} aria-hidden="true" /></summary>
                <dl>
                  <dt>Problem</dt><dd>{project.problem}</dd>
                  <dt>Solution</dt><dd>{project.solution}</dd>
                </dl>
              </details>
              <div className="project-links">
                <a href={project.repository}><GitHubIcon size={16} /> Source code<span className="sr-only"> for {project.name}</span><ArrowUpRight size={14} aria-hidden="true" /></a>
                {project.demo && <a href={project.demo}>View website <ArrowUpRight size={14} aria-hidden="true" /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-wrap content-section education-grid" id="education" tabIndex={-1} aria-labelledby="education-heading">
      <div>
        <SectionHeading label="Education" title="Academic background." id="education-heading" />
        <ol className="timeline">
          <li>
            <GraduationCap size={24} aria-hidden="true" />
            <div><p className="overline">In progress</p><h3>B.Tech in Electronics and Communication Engineering</h3><p>Vignan’s Lara Institute of Technology and Science</p></div>
          </li>
        </ol>
      </div>
      <div className="resume-panel">
        <ArrowDownToLine size={22} aria-hidden="true" />
        <h3>Résumé</h3>
        <p>Education, skills and contact information in one PDF.</p>
        <div>
          <a href={resume} download={resumeFilename}>Download PDF <ArrowDownToLine size={16} aria-hidden="true" /></a>
          <a href={resume} target="_blank" rel="noreferrer">Preview PDF <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section-wrap content-section" id="certifications" tabIndex={-1} aria-labelledby="certifications-heading">
      <div className="section-heading"><h2 id="certifications-heading">Certifications</h2></div>
      <p className="body-copy">Verified credentials will appear here.</p>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-wrap content-section contact-grid" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div>
        <SectionHeading label="Contact" title="Let’s connect." id="contact-heading" />
        <p className="contact-copy">I’m interested in embedded software and engineering internship opportunities. Reach out to discuss a role, a project or an idea.</p>
        <div className="contact-links">
          <a href={'mailto:' + email}><Mail size={18} aria-hidden="true" />{email}</a>
          <a href={github}><GitHubIcon />GitHub<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}

function Portfolio({ replay }: { replay: () => void }) {
  const [theme, setTheme] = useState<PortfolioTheme>(() => {
    try {
      return localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // The theme still works without persistent storage.
    }
  }

  return (
    <div className="portfolio" data-theme={theme}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PortfolioHeader theme={theme} onThemeToggle={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        <PortfolioHero /><About /><Skills /><Projects /><Education /><Certifications /><Contact />
      </main>
      <footer className="footer">
        <div className="section-wrap footer-content">
          <span>© {new Date().getFullYear()} {fullName}</span>
          <div>
            <button type="button" className="replay" onClick={replay}><Play size={14} aria-hidden="true" /> Replay intro</button>
            <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(shouldPlayEntrance);
  const focusHome = useRef(false);
  useLayoutEffect(() => {
    const section = location.hash.slice(1);
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const finish = useCallback(() => {
    rememberEntrance();
    focusHome.current = true;
    setPlaying(false);
  }, []);
  const replay = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.getElementById('hero-heading')?.focus();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPlaying(true);
  };
  useEffect(() => {
    if (!playing && focusHome.current) {
      document.getElementById('hero-heading')?.focus({ preventScroll: true });
      focusHome.current = false;
    }
  }, [playing]);

  useLayoutEffect(() => {
    document.title = playing ? 'VARA' : fullName + ' | Engineering Portfolio';
  }, [playing]);

  if (playing) return <Entrance finish={finish} />;

  return <Portfolio replay={replay} />;
}
