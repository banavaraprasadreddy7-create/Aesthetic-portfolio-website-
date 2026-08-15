import { Cpu, Eye } from 'lucide-react';

interface LabModeToggleProps {
  is3DMode: boolean;
  onToggle: () => void;
  webGLSupported: boolean;
}

export function LabModeToggle({ is3DMode, onToggle, webGLSupported }: LabModeToggleProps) {
  if (!webGLSupported) {
    return (
      <div className="px-3 py-1 rounded-full bg-dark-900 border border-white/10 text-[10px] font-mono text-gray-400 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span>2D MODE (WebGL N/A)</span>
      </div>
    );
  }

  return (
    <button
      onClick={onToggle}
      className="relative p-1 rounded-full bg-dark-900 border border-primary-500/40 hover:border-primary-500 transition-all flex items-center shadow-inner group"
      title={is3DMode ? "Switch to 2D Clean Mode" : "Switch to 3D Lab Mode"}
    >
      <div className="flex items-center text-[10px] font-mono font-bold">
        <span
          className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all duration-300 ${
            is3DMode
              ? 'bg-primary-500 text-white shadow-[0_0_12px_rgba(249,115,22,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Cpu className="w-3 h-3" />
          <span>3D LAB MODE</span>
        </span>

        <span
          className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all duration-300 ${
            !is3DMode
              ? 'bg-cyan-500 text-white shadow-[0_0_12px_rgba(0,240,255,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Eye className="w-3 h-3" />
          <span>2D MODE</span>
        </span>
      </div>
    </button>
  );
}
