import { ArrowUp, Cpu } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-dark-950/90 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: ECE System Status Indicator */}
        <div className="flex items-center gap-2.5 text-xs font-mono text-gray-400">
          <Cpu className="w-4 h-4 text-primary-400 shrink-0" />
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white font-semibold">SYSTEM ONLINE</span>
          </span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-400 hidden xs:inline">ECE LAB READY</span>
        </div>

        {/* Center: Copyright & Attribution */}
        <div className="text-center text-xs font-mono text-gray-400">
          <p>
            © {new Date().getFullYear()} <span className="text-white font-semibold">Vara Prasad</span> • ECE &amp; Embedded Systems Engineer
          </p>
        </div>

        {/* Right: Return to Top Button */}
        <button
          onClick={scrollToTop}
          className="px-3 py-1.5 rounded-lg bg-dark-900 hover:bg-dark-800 text-gray-300 hover:text-white border border-white/10 hover:border-primary-500/40 text-xs font-mono flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
          aria-label="Scroll to top of page"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-primary-400" />
        </button>
      </div>
    </footer>
  );
}
