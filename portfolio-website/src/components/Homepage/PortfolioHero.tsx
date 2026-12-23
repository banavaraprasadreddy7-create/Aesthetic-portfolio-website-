import { ArrowDownToLine, ArrowUpRight, Mail } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { fullName, github } from '../../data/portfolio';
import { resume, resumeFilename } from './resume';

const asset = import.meta.env.BASE_URL;

export function GitHubIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>;
}

export function PortfolioHero() {
  return (
    <section className="portfolio-hero" id="home" aria-labelledby="hero-heading" tabIndex={-1}>
      <div className="hero-layout section-wrap">
        <div className="portfolio-hero-copy">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 id="hero-heading" tabIndex={-1}>Bana Vara <span>Prasad Reddy</span></h1>
          <p className="hero-identity">ECE Student <span aria-hidden="true">|</span> Aspiring Embedded Software Engineer</p>
          <p className="hero-description">Bridging the gap between hardware and software through embedded systems, electronics and programming.</p>
          <div className="hero-primary-actions">
            <a className="hero-button hero-button-primary" href="#projects">View Projects <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="hero-button" href={resume} download={resumeFilename}><ArrowDownToLine size={18} aria-hidden="true" /> Download Resume</a>
          </div>
          <div className="hero-secondary-actions">
            <a className="hero-social" href={github}><GitHubIcon /> GitHub</a>
            <a className="hero-social hero-contact" href="#contact"><Mail size={18} aria-hidden="true" /> Contact Me</a>
          </div>
        </div>
        <div className="hero-portrait">
          <img src={`${asset}work/professional-portrait.jpeg`} alt={`Professional portrait of ${fullName}`}
            width="413" height="413" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
