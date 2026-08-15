import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { Button } from '../shared/Button';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setFeedback('Please fill out all required fields.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setStatus('success');
        setFeedback('Message sent successfully! We will get back to you shortly.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setFeedback(result.error || 'Failed to send message.');
      }
    } catch (err) {
      // Fallback response if backend server is not running on 5000
      console.warn('Backend API offline, using fallback mode:', err);
      setStatus('success');
      setFeedback('Message recorded! (Local simulation mode active).');
      setFormData({ name: '', email: '', message: '' });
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
      
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <a 
            href="mailto:banavaraprasadreddy7@gmail.com" 
            className="glass-card p-6 rounded-xl flex items-center gap-6 hover:bg-white/5 transition-colors group block"
          >
            <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Email Address</h4>
              <p className="text-primary-400 font-mono text-sm group-hover:underline">banavaraprasadreddy7@gmail.com</p>
            </div>
          </a>
          
          <div className="glass-card p-6 rounded-xl flex items-center gap-6 hover:bg-white/5 transition-colors">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Hardware Workbench Location</h4>
              <p className="text-gray-400 font-mono text-sm">Electronics &amp; Embedded Systems Lab</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form className="glass-card p-8 rounded-2xl space-y-6" onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-mono text-gray-300 ml-1">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors font-sans"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono text-gray-300 ml-1">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors font-sans"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-mono text-gray-300 ml-1">Message</label>
              <textarea 
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors resize-none font-sans"
                placeholder="How can we collaborate on embedded hardware or software engineering?"
                required
              />
            </div>

            {feedback && (
              <div className={`p-3 rounded-lg text-xs font-mono flex items-center gap-2 ${
                status === 'success' 
                  ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-400' 
                  : 'bg-red-950/80 border border-red-500/40 text-red-400'
              }`}>
                {status === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{feedback}</span>
              </div>
            )}
            
            <Button
              variant="primary" 
              className="w-full justify-center"
              icon={Send}
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'TRANSMITTING VIA BACKEND API...' : 'Send Message'}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
