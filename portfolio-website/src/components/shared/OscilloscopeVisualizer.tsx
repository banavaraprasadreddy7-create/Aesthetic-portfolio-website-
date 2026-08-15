import { useEffect, useRef, useState } from 'react';
import { Activity, Play, Pause } from 'lucide-react';

type WaveformType = 'sine' | 'pwm' | 'clock' | 'echo';

export function OscilloscopeVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [waveform, setWaveform] = useState<WaveformType>('pwm');
  const [frequency, setFrequency] = useState<number>(40); // kHz
  const [dutyCycle, setDutyCycle] = useState<number>(50); // %
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Dark Oscilloscope CRT Display Background
      ctx.fillStyle = '#02110c'; // Deep dark phosphor green-black
      ctx.fillRect(0, 0, width, height);

      // Draw Grid Lines (10 x 8 Oscilloscope Divisions)
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 1;

      const cols = 10;
      const rows = 8;
      const dx = width / cols;
      const dy = height / rows;

      for (let c = 1; c < cols; c++) {
        ctx.beginPath();
        ctx.setLineDash(c === 5 ? [2, 2] : []);
        ctx.moveTo(c * dx, 0);
        ctx.lineTo(c * dx, height);
        ctx.stroke();
      }

      for (let r = 1; r < rows; r++) {
        ctx.beginPath();
        ctx.setLineDash(r === 4 ? [2, 2] : []);
        ctx.moveTo(0, r * dy);
        ctx.lineTo(width, r * dy);
        ctx.stroke();
      }

      ctx.setLineDash([]); // Reset line dash

      // Center Crosshair Lines
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      // Render Active Waveform
      ctx.beginPath();
      ctx.strokeStyle = waveform === 'pwm' ? '#00f0ff' : waveform === 'echo' ? '#f97316' : '#10b981';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 8;

      const centerY = height / 2;
      const amplitude = height * 0.32;
      const freqFactor = (frequency / 20) * 0.03;

      for (let x = 0; x < width; x++) {
        let y = centerY;
        const t = x * freqFactor + (isPlaying ? time : 0);

        if (waveform === 'sine') {
          y = centerY - Math.sin(t) * amplitude;
        } else if (waveform === 'pwm') {
          const cycle = (t % (Math.PI * 2)) / (Math.PI * 2);
          const highRatio = dutyCycle / 100;
          y = cycle < highRatio ? centerY - amplitude : centerY + amplitude * 0.8;
        } else if (waveform === 'clock') {
          const cycle = (t % (Math.PI * 2)) / (Math.PI * 2);
          y = cycle < 0.5 ? centerY - amplitude : centerY + amplitude * 0.8;
        } else if (waveform === 'echo') {
          // Ultrasonic HC-SR04 pulse burst
          const burstCycle = (t % (Math.PI * 6)) / (Math.PI * 6);
          if (burstCycle < 0.3) {
            y = centerY - Math.sin(t * 8) * amplitude * Math.exp(-burstCycle * 6);
          } else {
            y = centerY;
          }
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      ctx.shadowBlur = 0; // Reset shadow glow

      if (isPlaying) {
        time += 0.06;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [waveform, frequency, dutyCycle, isPlaying]);

  return (
    <div className="glass-card rounded-2xl p-6 border border-emerald-500/30 shadow-2xl relative overflow-hidden my-12">
      {/* Oscilloscope Instrument Bezel Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-4 border-b border-white/10 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-bold uppercase">
                RIGOL DSO-2000
              </span>
              <span className="text-[10px] font-mono text-cyan-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                TRIG'D (AUTO)
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">Digital Storage Oscilloscope &amp; Waveform Analyzer</h3>
          </div>
        </div>

        {/* Telemetry Metrics Readout */}
        <div className="flex items-center gap-3 text-xs font-mono bg-dark-950 px-3 py-1.5 rounded-lg border border-white/10">
          <div>
            <span className="text-gray-400 text-[10px] block">Vpp:</span>
            <span className="text-emerald-400 font-bold">3.30 V</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10" />
          <div>
            <span className="text-gray-400 text-[10px] block">Vrms:</span>
            <span className="text-cyan-400 font-bold">2.33 V</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10" />
          <div>
            <span className="text-gray-400 text-[10px] block">Freq:</span>
            <span className="text-primary-400 font-bold">{frequency}.00 kHz</span>
          </div>
        </div>
      </div>

      {/* Main CRT Scope Screen & Side Controls */}
      <div className="grid lg:grid-cols-12 gap-6 items-center">
        {/* Scope Canvas Display */}
        <div className="lg:col-span-8 relative">
          <div className="rounded-xl overflow-hidden border-2 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.15)] relative">
            <canvas
              ref={canvasRef}
              width={640}
              height={320}
              className="w-full h-[240px] sm:h-[280px] block bg-dark-950"
            />
            {/* Screen Overlay Text */}
            <div className="absolute top-2 left-3 text-[10px] font-mono text-emerald-400/80 pointer-events-none">
              CH1: 1.00V/div • 10.0us/div • {waveform.toUpperCase()} MODE
            </div>
          </div>
        </div>

        {/* Oscilloscope Signal Controls Panel */}
        <div className="lg:col-span-4 space-y-4 bg-dark-950/80 p-4 rounded-xl border border-white/10">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-2">
              WAVEFORM GENERATOR SELECT
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setWaveform('pwm')}
                className={`px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                  waveform === 'pwm'
                    ? 'bg-cyan-950/80 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                    : 'bg-dark-900 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                PWM Signal
              </button>

              <button
                onClick={() => setWaveform('sine')}
                className={`px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                  waveform === 'sine'
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                    : 'bg-dark-900 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                Sine Wave
              </button>

              <button
                onClick={() => setWaveform('clock')}
                className={`px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                  waveform === 'clock'
                    ? 'bg-purple-950/80 border-purple-500 text-purple-400'
                    : 'bg-dark-900 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                240MHz Clock
              </button>

              <button
                onClick={() => setWaveform('echo')}
                className={`px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                  waveform === 'echo'
                    ? 'bg-orange-950/80 border-orange-500 text-orange-400'
                    : 'bg-dark-900 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                Ultrasonic Echo
              </button>
            </div>
          </div>

          {/* Frequency & Duty Cycle Sliders */}
          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                <span>Signal Frequency</span>
                <span className="text-emerald-400 font-bold">{frequency} kHz</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-dark-900 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {waveform === 'pwm' && (
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                  <span>PWM Duty Cycle</span>
                  <span className="text-cyan-400 font-bold">{dutyCycle}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={dutyCycle}
                  onChange={(e) => setDutyCycle(Number(e.target.value))}
                  className="w-full accent-cyan-500 bg-dark-900 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-between border-t border-white/10">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'FREEZE WAVEFORM' : 'RUN OSCILLOSCOPE'}</span>
            </button>

            <span className="text-[10px] font-mono text-gray-400">
              SAMPLING: 100MS/s
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
