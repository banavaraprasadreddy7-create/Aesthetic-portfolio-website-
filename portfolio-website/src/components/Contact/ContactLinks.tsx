import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { email, github } from '../../data/portfolio';
import { GitHubIcon } from '../Homepage/PortfolioHero';

export function ContactLinks() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Could not copy the address. You can select it above.');
    }
  }

  return (
    <div className="contact-links">
      <a href={'mailto:' + email}><Mail size={18} aria-hidden="true" />{email}</a>
      <a href={github}><GitHubIcon />GitHub<ArrowUpRight size={14} aria-hidden="true" /></a>
      <button className="contact-copy-button" type="button" onClick={() => void copyEmail()}>
        <Copy size={16} aria-hidden="true" /> Copy email address
      </button>
      <p className="contact-copy-status" role="status">{copyStatus}</p>
    </div>
  );
}
