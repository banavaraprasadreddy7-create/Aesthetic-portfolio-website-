import { Cpu } from 'lucide-react';

export function PCB2DCard() {
  return (
    <div className="w-full min-h-[260px] xs:min-h-[280px] sm:min-h-[320px] md:min-h-[380px] flex flex-col justify-between p-3 xs:p-4 sm:p-6 rounded-xl bg-dark-950/90 border border-cyan-500/40 relative overflow-hidden font-mono">
      {/* 2D PCB Substrate Vector Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:20px_20px] sm:bg-[size:24px_24px] pointer-events-none" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between z-10 border-b border-cyan-500/30 pb-3 gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-white">ESP32-S3 PCB (2D SCHEMATIC)</span>
        </div>
        <span className="text-[9px] sm:text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
          2D CLEAN MODE ACTIVE
        </span>
      </div>

      {/* Center 2D Circuit Schematic Block */}
      <div className="relative z-10 my-auto py-3 sm:py-4 text-center space-y-3">
        <div className="inline-block p-2.5 xs:p-3 sm:p-4 rounded-xl bg-dark-900 border-2 border-primary-500/60 shadow-[0_0_25px_rgba(249,115,22,0.2)] max-w-full">
          <div className="text-xs sm:text-sm text-primary-400 font-bold mb-1">ESP32-S3 WROOM IC MODULE</div>
          <div className="text-[10px] sm:text-xs text-gray-400">240MHz Xtensa Dual-Core • 512KB SRAM</div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 xs:gap-1.5 sm:gap-2 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/10 text-[9px] sm:text-[10px] text-cyan-400 font-semibold">
            <div className="p-1 rounded bg-dark-950 border border-cyan-500/30">3.3V REG</div>
            <div className="p-1 rounded bg-dark-950 border border-cyan-500/30">GND PLANE</div>
            <div className="p-1 rounded bg-dark-950 border border-cyan-500/30">GPIO18 (ECHO)</div>
            <div className="p-1 rounded bg-dark-950 border border-cyan-500/30">GPIO5 (TRIG)</div>
          </div>
        </div>
      </div>

      {/* Footer LED status indicators */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between z-10 border-t border-cyan-500/30 pt-3 text-[10px] sm:text-[11px] text-gray-400 gap-2">
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            PWR_OK
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            TX/RX
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            PWM_ACTIVE
          </span>
        </div>
        <span className="text-[9px] sm:text-[10px] text-gray-400">ZERO WEBGL LOAD</span>
      </div>
    </div>
  );
}
