import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { Button } from '../shared/Button';
import { 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  ExternalLink,
  Clock,
  Sparkles
} from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: '', 
    message: '' 
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const TARGET_EMAIL = 'banavaraprasadreddy7@gmail.com';

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    copyToClipboard(TARGET_EMAIL);
  };

  const getMailtoUrl = () => {
    const subjectLine = formData.subject || `ECE Portfolio Inquiry from ${formData.name || 'Visitor'}`;
    const bodyContent = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    return `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;
  };

  const getGmailWebUrl = () => {
    const subjectLine = formData.subject || `ECE Portfolio Inquiry from ${formData.name || 'Visitor'}`;
    const bodyContent = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setFeedback('Please fill out all required fields (Name, Email, and Message).');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const subject = formData.subject.trim() || `ECE Portfolio Contact from ${formData.name.trim()}`;

    try {
      let isSuccess = false;
      let responseMsg = '';

      // First attempt: ECE Backend API
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject,
            message: formData.message.trim()
          })
        });

        const data = await response.json().catch(() => ({}));
        if (response.ok && (data.success !== false)) {
          isSuccess = true;
          responseMsg = data.message || 'Message sent! Email delivered to Banavara Prasad Reddy.';
        }
      } catch {
        // Backend API unreachable, fall through to cloud dispatcher
      }

      // Second attempt if backend was unreachable: Cloud FormSubmit Direct
      if (!isSuccess) {
        try {
          const directRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: formData.name.trim(),
              email: formData.email.trim(),
              _subject: subject,
              message: formData.message.trim(),
              _template: 'box'
            })
          });

          if (directRes.ok) {
            isSuccess = true;
            responseMsg = 'Message sent! Email delivered directly to Banavara Prasad Reddy.';
          }
        } catch {
          // Both attempts failed
        }
      }

      if (isSuccess) {
        setStatus('success');
        setFeedback(responseMsg || 'Message transmitted successfully! Check your inbox.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setFeedback('Could not send message automatically. Please click "Open in Mail App" below to send.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network connection issue. Use direct email options below.');
    }
  };

  return (
    <section id="contact" className="section-container relative z-10 pb-32">
      <SectionTitle 
        title="Get In Touch" 
        highlight="Touch"
        subtitle="Connect directly with our ECE hardware & software engineering workbench"
        icLabel="IC_CONTACT_API_ROUTER"
      />
      
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-5"
        >
          {/* Primary Email Address Card */}
          <div className="glass-card p-6 rounded-2xl border border-primary-500/40 relative overflow-hidden bg-gradient-to-br from-dark-900/90 to-primary-950/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-primary-400 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-primary-400 uppercase tracking-wider font-semibold">Primary Contact</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Active Channel" />
                </div>
                <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider mt-0.5">Email Address</h4>
                <a 
                  href={`mailto:${TARGET_EMAIL}`}
                  className="text-base font-bold text-white font-mono hover:text-primary-400 transition-colors break-all block mt-1"
                >
                  {TARGET_EMAIL}
                </a>
              </div>
            </div>

            {/* Quick Email Action Buttons */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 xs:gap-2.5 mt-4 sm:mt-5 pt-4 border-t border-white/10">
              <button
                onClick={handleCopyEmail}
                className="px-3 py-2 rounded-xl bg-dark-900/90 hover:bg-dark-800 border border-white/10 hover:border-primary-500/40 text-xs font-mono text-gray-300 hover:text-white flex items-center justify-center gap-2 transition-all active:scale-95"
                title="Copy Email Address to Clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-primary-400" />}
                <span className="font-semibold">{copied ? 'COPIED!' : 'COPY EMAIL'}</span>
              </button>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-primary-500/10 hover:bg-primary-500/20 border border-primary-500/30 text-xs font-mono text-primary-300 hover:text-white flex items-center justify-center gap-2 transition-all active:scale-95"
                title="Open directly in Gmail web composer"
              >
                <ExternalLink className="w-4 h-4 text-primary-400" />
                <span className="font-semibold">GMAIL WEB</span>
              </a>
            </div>
          </div>
          
          {/* Hardware Lab Location Card */}
          <div className="glass-card p-4 xs:p-5 sm:p-6 rounded-2xl flex items-start gap-3 xs:gap-4 border border-white/10">
            <div className="w-10 h-10 xs:w-12 xs:h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <MapPin className="w-5 h-5 xs:w-6 xs:h-6" />
            </div>
            <div>
              <h4 className="text-xs xs:text-sm font-mono text-gray-400 uppercase tracking-wider">Workbench Location</h4>
              <p className="text-sm xs:text-base font-bold text-white font-mono mt-0.5">Electronics &amp; Embedded Systems Lab</p>
              <p className="text-[11px] xs:text-xs text-gray-400 font-sans mt-1">Specialized in FPGA, Embedded Microcontrollers &amp; PCB Design</p>
            </div>
          </div>

          {/* Response Latency & Availability Card */}
          <div className="glass-card p-4 xs:p-5 rounded-2xl flex items-center gap-3 xs:gap-4 border border-white/10 bg-dark-900/60">
            <div className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-4 h-4 xs:w-5 xs:h-5" />
            </div>
            <div className="text-xs font-mono">
              <p className="text-white font-semibold flex items-center gap-2">
                <span>Response Time</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">&lt; 24 Hours</span>
              </p>
              <p className="text-gray-400 mt-0.5 font-sans text-[11px] xs:text-xs">Available for hardware design, firmware development &amp; research collaborations.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form className="glass-card p-4 xs:p-6 sm:p-8 rounded-2xl space-y-4 xs:space-y-5 border border-white/10 shadow-2xl relative" onSubmit={handleSubmit}>
            {/* Header Badge */}
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between border-b border-white/10 pb-3 sm:pb-4 gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-xs text-primary-400">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">DIRECT TRANSMISSION PROTOCOL</span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-gray-400 bg-white/5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg border border-white/5 shrink-0">
                PORT_587 // SMTP_READY
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block font-medium">
                  Your Name <span className="text-primary-400">*</span>
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-dark-900/90 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors font-sans text-base sm:text-sm placeholder-gray-500"
                  placeholder="e.g. Alex Johnson"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block font-medium">
                  Your Email <span className="text-primary-400">*</span>
                </label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-dark-900/90 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors font-sans text-base sm:text-sm placeholder-gray-500"
                  placeholder="alex@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block font-medium">
                Subject / Topic
              </label>
              <input 
                type="text" 
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-dark-900/90 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors font-sans text-base sm:text-sm placeholder-gray-500"
                placeholder="e.g. Hardware Collaboration / Project Inquiry / Firmware"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block font-medium">
                Inquiry Message <span className="text-primary-400">*</span>
              </label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-dark-900/90 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors resize-none font-sans text-base sm:text-sm placeholder-gray-500"
                placeholder="Describe your project, inquiry, or question..."
                required
              />
            </div>

            {/* Feedback Notifications */}
            {feedback && (
              <div className={`p-4 rounded-xl text-xs font-mono flex flex-col gap-3 transition-all ${
                status === 'success' 
                  ? 'bg-emerald-950/90 border border-emerald-500/40 text-emerald-300' 
                  : 'bg-red-950/90 border border-red-500/40 text-red-300'
              }`}>
                <div className="flex items-center gap-2.5">
                  {status === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  )}
                  <span className="font-semibold">{feedback}</span>
                </div>

                {status === 'error' && (
                  <div className="flex flex-wrap gap-2 pt-1 border-t border-red-500/20">
                    <a
                      href={getMailtoUrl()}
                      className="px-3 py-1.5 rounded-lg bg-red-900/60 hover:bg-red-800/80 border border-red-500/40 text-white text-[11px] font-mono inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send via Native Mail App
                    </a>
                    <a
                      href={getGmailWebUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-mono inline-flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Draft in Gmail Web
                    </a>
                  </div>
                )}
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="primary" 
                className="flex-1 justify-center py-3.5"
                icon={Send}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'TRANSMITTING MESSAGE...' : 'Send Message'}
              </Button>

              <a
                href={getMailtoUrl()}
                className="px-4 py-3 rounded-xl bg-dark-900 hover:bg-dark-800 border border-white/10 hover:border-white/20 text-xs font-mono text-gray-300 hover:text-white flex items-center justify-center gap-2 transition-colors active:scale-95"
                title="Launch default desktop/mobile email client"
              >
                <Mail className="w-4 h-4 text-primary-400" />
                <span>Open in Mail App</span>
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
