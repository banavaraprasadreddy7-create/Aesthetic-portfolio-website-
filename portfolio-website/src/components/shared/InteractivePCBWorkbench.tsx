import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, Activity, Radio, ChevronRight, RefreshCw, Terminal } from 'lucide-react';

interface HardwareComponent {
  id: string;
  name: string;
  category: 'Sensor' | 'MCU' | 'Logic' | 'Output';
  voltage: string;
  interfaceType: string;
  description: string;
  status: string;
  pinout: string[];
  metrics: { label: string; value: string }[];
}

const hardwareComponents: HardwareComponent[] = [
  {
    id: 'sensor',
    name: 'HC-SR04 Ultrasonic Sensor',
    category: 'Sensor',
    voltage: '5.0V DC',
    interfaceType: 'GPIO / Echo & Trig',
    description: 'Emits 40kHz ultrasonic sound waves to measure distance to targets with 3mm precision.',
    status: 'ACTIVE_EMITTING',
    pinout: ['VCC (+5V)', 'Trig (GPIO5)', 'Echo (GPIO18)', 'GND'],
    metrics: [
      { label: 'Frequency', value: '40 kHz' },
      { label: 'Range', value: '2cm - 400cm' },
      { label: 'Sampling Rate', value: '50 Hz' }
    ]
  },
  {
    id: 'esp32',
    name: 'ESP32-S3 Microcontroller',
    category: 'MCU',
    voltage: '3.3V DC',
    interfaceType: 'SPI / I2C / UART / ADC',
    description: 'Dual-core Xtensa LX7 processor running at 240MHz with Wi-Fi & Bluetooth LE connectivity.',
    status: 'PROCESSING_SIGNAL',
    pinout: ['GPIO5 (Trig)', 'GPIO18 (Echo)', 'GPIO21 (I2C_SDA)', 'GPIO22 (I2C_SCL)'],
    metrics: [
      { label: 'Clock Speed', value: '240 MHz' },
      { label: 'SRAM', value: '512 KB' },
      { label: 'Flash Memory', value: '8 MB' }
    ]
  },
  {
    id: 'logic',
    name: 'Embedded Signal Processing',
    category: 'Logic',
    voltage: 'Logic Level (3.3V)',
    interfaceType: 'FreeRTOS / C++ Firmware',
    description: 'Applies Kalman filtering & threshold logic to raw sensor pulse duration data.',
    status: 'FILTER_COMPUTING',
    pinout: ['Buffer[64]', 'Kalman_Q = 0.01', 'Kalman_R = 0.1'],
    metrics: [
      { label: 'Latency', value: '< 2.5 ms' },
      { label: 'Filter Error', value: '± 0.2%' },
      { label: 'Task Priority', value: 'Priority 5' }
    ]
  },
  {
    id: 'output',
    name: 'Piezo Buzzer & OLED Output',
    category: 'Output',
    voltage: '3.3V / PWM',
    interfaceType: 'PWM Duty Cycle / SSD1306 I2C',
    description: 'Provides acoustic haptic feedback frequency & displays real-time telemetry.',
    status: 'PWM_TRIGGERED',
    pinout: ['GPIO25 (Buzzer PWM)', 'GPIO21 (OLED SDA)', 'GPIO22 (OLED SCL)'],
    metrics: [
      { label: 'PWM Freq', value: '2.4 kHz' },
      { label: 'OLED Res', value: '128x64 px' },
      { label: 'Duty Cycle', value: '75%' }
    ]
  }
];

export function InteractivePCBWorkbench() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const currentComp = hardwareComponents[activeStep];

  const handleNextStep = () => {
    setActiveStep((prev) => (prev + 1) % hardwareComponents.length);
  };

  return (
    <div className="glass-card rounded-2xl p-3 xs:p-4 sm:p-6 border border-primary-500/30 shadow-2xl relative overflow-hidden my-6 sm:my-12">
      {/* Workbench Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-4 sm:mb-6 border-b border-white/10 gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-primary-400 mb-1">
            <Cpu className="w-4 h-4 text-primary-500 shrink-0" />
            <span className="truncate">ECE INTERACTIVE WORKBENCH</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1 shrink-0" />
          </div>
          <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-white">
            Hardware Signal Pipeline Visualizer
          </h3>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono flex items-center gap-1.5 sm:gap-2 transition-all border ${
              isSimulating
                ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/40'
                : 'bg-dark-900 text-gray-400 border-white/10'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'STREAMING' : 'PAUSED'}</span>
          </button>

          <button
            onClick={handleNextStep}
            className="px-2.5 xs:px-3 sm:px-3.5 py-1.5 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-[11px] sm:text-xs font-mono font-semibold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <span>NEXT STAGE</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Signal Flow Diagram Bar: Sensor -> ESP32 -> Processing -> Output */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 xs:gap-2 sm:gap-3 mb-6 sm:mb-8">
        {hardwareComponents.map((comp, idx) => {
          const isActive = idx === activeStep;
          const isPast = idx < activeStep;

          return (
            <button
              key={comp.id}
              onClick={() => setActiveStep(idx)}
              className={`p-2 xs:p-2.5 sm:p-4 rounded-xl border text-left transition-all relative overflow-hidden group ${
                isActive
                  ? 'bg-primary-950/40 border-primary-500 shadow-[0_0_20px_rgba(249,115,22,0.25)]'
                  : isPast
                  ? 'bg-dark-900/60 border-cyan-500/30 text-gray-300'
                  : 'bg-dark-900/40 border-white/10 text-gray-400 hover:border-white/20'
              }`}
            >
              {/* Active Trace Line Accent */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-cyan-400 animate-pulse" />
              )}

              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-[8px] xs:text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-primary-400">
                  STAGE 0{idx + 1}
                </span>
                {idx === 0 && <Radio className="w-3.5 h-3.5 text-orange-400 shrink-0" />}
                {idx === 1 && <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                {idx === 2 && <Activity className="w-3.5 h-3.5 text-purple-400 shrink-0" />}
                {idx === 3 && <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </div>

              <h4 className="font-bold text-[11px] xs:text-xs sm:text-sm text-white mb-0.5 sm:mb-1 truncate group-hover:text-primary-400 transition-colors">
                {comp.name}
              </h4>
              <p className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono text-gray-400">{comp.category}</p>
            </button>
          );
        })}
      </div>

      {/* Signal Flow Connection Trace Animation */}
      <div className="relative py-2 mb-6">
        <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden border border-white/10 relative">
          {/* Animated copper signal pulse moving across stages */}
          <motion.div
            className="h-full bg-gradient-to-r from-primary-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_#00f0ff]"
            animate={{
              left: `${(activeStep / (hardwareComponents.length - 1)) * 75}%`,
              width: '25%'
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ position: 'relative' }}
          />
        </div>
        <div className="flex justify-between text-[9px] sm:text-[10px] font-mono text-gray-400 mt-1 px-1">
          <span>Sensor</span>
          <span>ESP32</span>
          <span>Kalman</span>
          <span>Output</span>
        </div>
      </div>

      {/* Selected Component Hardware Datasheet Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentComp.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-12 gap-5 sm:gap-6 bg-dark-950/80 p-4 sm:p-5 rounded-xl border border-white/10"
        >
          {/* Left Column: Specs & Operating State */}
          <div className="md:col-span-7 space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-3 gap-2">
              <div>
                <span className="text-[9px] sm:text-[10px] font-mono text-primary-400 uppercase tracking-widest block">
                  COMPONENT DATASHEET
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white">{currentComp.name}</h4>
              </div>
              <span className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 self-start sm:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {currentComp.status}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
              {currentComp.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              <div className="p-2.5 rounded-lg bg-dark-900 border border-white/5">
                <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 block">OPERATING VOLTAGE</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-primary-400">{currentComp.voltage}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-dark-900 border border-white/5">
                <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 block">BUS INTERFACE</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-cyan-400">{currentComp.interfaceType}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pin Wiring & Live Telemetry Metrics */}
          <div className="md:col-span-5 space-y-3 sm:space-y-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div>
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Terminal className="w-3 h-3 text-primary-400" />
                HARDWARE PIN MAPPING
              </span>
              <div className="space-y-1">
                {currentComp.pinout.map((pin, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px] sm:text-xs font-mono py-1 px-2 sm:px-2.5 rounded bg-dark-900/90 border border-white/5">
                    <span className="text-gray-300 truncate max-w-[70%]">{pin}</span>
                    <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold shrink-0">CONNECTED</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1 sm:pt-2">
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-2">
                LIVE METRICS
              </span>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {currentComp.metrics.map((m, idx) => (
                  <div key={idx} className="text-center p-1.5 sm:p-2 rounded bg-dark-900/60 border border-white/5 min-w-0">
                    <span className="text-[8px] sm:text-[9px] font-mono text-gray-400 block truncate">{m.label}</span>
                    <span className="text-[10px] xs:text-[11px] sm:text-xs font-mono font-bold text-white truncate block">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
