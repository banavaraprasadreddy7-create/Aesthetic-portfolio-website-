import { motion } from 'framer-motion';
import { SectionTitle } from '../shared/SectionTitle';
import { Button } from '../shared/Button';
import { Mail, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="section-container relative z-10 pb-32">
      <SectionTitle 
        title="Get In Touch" 
        highlight="Touch"
        subtitle="Let's build something extraordinary together"
      />
      
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="glass-card p-6 rounded-xl flex items-center gap-6 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Email</h4>
              <p className="text-gray-400">hello@yourdomain.com</p>
            </div>
          </div>
          
          <div className="glass-card p-6 rounded-xl flex items-center gap-6 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Location</h4>
              <p className="text-gray-400">Remote / Worldwide</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form className="glass-card p-8 rounded-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-300 ml-1">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-300 ml-1">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-gray-300 ml-1">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            
            <Button variant="primary" className="w-full justify-center">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
