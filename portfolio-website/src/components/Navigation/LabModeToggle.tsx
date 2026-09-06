import { Cpu, Eye } from 'lucide-react';

interface LabModeToggleProps {
  is3DMode: boolean;
  onToggle: () => void;
  webGLSupported: boolean;
}

export function LabModeToggle({ is3DMode, onToggle, webGLSupported }: LabModeToggleProps) {
  if (!webGLSupported) {
    return (
      <div className="px-2.5 sm:px-3 py-1 rounded-full bg-dark-900 border border-white/10 text-[10px] font-mono text-gray-400 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span className="hidden sm:inline">2D MODE (WebGL N/A)</span>
        <span className="sm:hidden">2D ONLY</span>
      </div>
    );
  }

  return (
    <button
      onClick={onToggle}
      className="relative p-1 rounded-full bg-dark-900 border border-primary-500/40 hover:border-primary-500 transition-all flex items-center shadow-inner group"
      title={is3DMode ? "Switch to 2D Clean Mode" : "Switch to 3D Lab Mode"}
      aria-label="Toggle 3D and 2D lab mode"
    >
      {/* Tablet / Desktop View */}
      <div className="hidden sm:flex items-center text-[9px] lg:text-[10px] font-mono font-bold">
        <span
          className={`px-2 lg:px-3 py-0.5 lg:py-1 rounded-full flex items-center gap-1 lg:gap-1.5 transition-all duration-300 ${
            is3DMode
              ? 'bg-primary-500 text-white shadow-[0_0_12px_rgba(249,115,22,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Cpu className="w-3 h-3" />
          <span>3D LAB</span>
        </span>

        <span
          className={`px-2 lg:px-3 py-0.5 lg:py-1 rounded-full flex items-center gap-1 lg:gap-1.5 transition-all duration-300 ${
            !is3DMode
              ? 'bg-cyan-500 text-white shadow-[0_0_12px_rgba(0,240,255,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Eye className="w-3 h-3" />
          <span>2D MODE</span>
        </span>
      </div>

      {/* Mobile Compact View */}
      <div className="sm:hidden flex items-center text-[9px] xs:text-[10px] font-mono font-bold px-1.5 xs:px-2 py-0.5 rounded-full">
        {is3DMode ? (
          <span className="flex items-center gap-1 text-primary-400">
            <Cpu className="w-3 h-3 text-primary-500 animate-pulse" />
            <span>3D LAB</span>
          </span>
        ) : (
          <span className="flex items-center gap-1 text-cyan-400">
            <Eye className="w-3 h-3 text-cyan-500" />
            <span>2D</span>
          </span>
        )}
      </div>
    </button>
  );
}
