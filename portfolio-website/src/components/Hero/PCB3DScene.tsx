import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html } from '@react-three/drei';
import { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import * as THREE from 'three';
import { X, Cpu, Zap, Radio, Activity, BookOpen } from 'lucide-react';

interface ComponentDetail {
  id: string;
  name: string;
  type: string;
  purpose: string;
  eceConcept: string;
}

const componentDetails: Record<string, ComponentDetail> = {
  esp32: {
    id: 'esp32',
    name: 'ESP32-S3 Microcontroller',
    type: 'Dual-Core Xtensa LX7 MCU',
    purpose: 'Executes main firmware, reads sensor inputs via GPIO interrupts, and drives output actuators.',
    eceConcept: 'Microcontroller Architecture, Interrupt Service Routines (ISR), FreeRTOS Multi-Tasking & Peripheral Buses (SPI/I2C).'
  },
  sensor: {
    id: 'sensor',
    name: 'HC-SR04 Ultrasonic Sensor Module',
    type: 'Proximity & Distance Sensor',
    purpose: 'Emits 40kHz acoustic waves and measures high-precision pulse width echo time.',
    eceConcept: 'Acoustic Time-of-Flight (ToF) distance measurement: d = (v × t) / 2 where v = 343 m/s.'
  },
  logic: {
    id: 'logic',
    name: 'Signal Conditioning & Kalman Filter IC',
    type: 'Embedded DSP / Logic Filter',
    purpose: 'Filters raw ultrasonic pulse jitter and eliminates multipath reflection noise.',
    eceConcept: 'Discrete Kalman Filter State Estimation, Digital Low-Pass Filtering & Noise Variance Reduction.'
  },
  output: {
    id: 'output',
    name: 'Piezo Buzzer & OLED Output Module',
    type: 'Haptic Actuator & Display',
    purpose: 'Translates proximity thresholds into variable PWM frequency tones and OLED telemetry.',
    eceConcept: 'Pulse Width Modulation (PWM) duty cycle control, acoustic frequency synthesis, and I2C serial bus protocol.'
  },
  power: {
    id: 'power',
    name: '3.3V Power Rail & LED Status Monitors',
    type: 'Power Management & Diagnostic LEDs',
    purpose: 'Regulates system voltage and provides visual diagnostics for Power, UART, and GPIO signals.',
    eceConcept: 'LDO Voltage Regulation, Power Distribution Networks (PDN), and LED Current-Limiting Resistor calculation.'
  }
};

function PCBBoardModel({ onSelectComponent }: { onSelectComponent: (detail: ComponentDetail) => void }) {
  const boardRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

  // Signal trace path: Sensor -> ESP32 -> Logic -> Output
  const signalPath = useMemo(() => {
    const points = [
      new THREE.Vector3(-1.4, 0.12, 1.0),  // Sensor
      new THREE.Vector3(-0.6, 0.15, 0.0),  // ESP32
      new THREE.Vector3(0.6, 0.12, 0.0),   // Logic Filter
      new THREE.Vector3(1.4, 0.12, -0.6)   // Output
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const progress = (time * 0.4) % 1;
      const point = signalPath.getPoint(progress);
      pulseRef.current.position.copy(point);
    }
  });

  return (
    <group ref={boardRef} rotation={[0.4, -0.5, 0.1]}>
      {/* Main PCB Substrate Board */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.2, 0.1, 3.2]} />
        <meshStandardMaterial 
          color="#0b291a" // Classic dark PCB green
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* PCB Edge Copper Border Trace */}
      <mesh position={[0, 0.055, 0]}>
        <boxGeometry args={[4.1, 0.01, 3.1]} />
        <meshStandardMaterial 
          color={hoveredComponent ? '#00f0ff' : '#d97706'} 
          emissive={hoveredComponent ? '#00f0ff' : '#000000'}
          emissiveIntensity={hoveredComponent ? 0.6 : 0}
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* 3D Copper Signal Flow Trace Route Tube */}
      <mesh position={[0, 0.02, 0]}>
        <tubeGeometry args={[signalPath, 32, 0.025, 8, false]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
      </mesh>

      {/* Animated Glowing Energy Pulse Sphere */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* 1. ESP32 Microcontroller IC Chip */}
      <group position={[-0.6, 0.15, 0]}>
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('ESP32-S3 Microcontroller'); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHoveredComponent(null); document.body.style.cursor = 'auto'; }}
          onClick={(e) => { e.stopPropagation(); onSelectComponent(componentDetails.esp32); }}
        >
          <boxGeometry args={[1.8, 0.12, 1.4]} />
          <meshStandardMaterial 
            color={hoveredComponent?.includes('ESP32') ? '#1e293b' : '#0f172a'} 
            emissive={hoveredComponent?.includes('ESP32') ? '#00f0ff' : '#000000'}
            emissiveIntensity={0.5}
            roughness={0.2} 
            metalness={0.5} 
          />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[1.6, 0.04, 1.2]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.1} metalness={0.9} />
        </mesh>
      </group>

      {/* 2. Ultrasonic Sensor Module (HC-SR04 Twin Cylinders) */}
      <group 
        position={[-1.4, 0.22, 1.0]}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('HC-SR04 Ultrasonic Sensor'); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHoveredComponent(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); onSelectComponent(componentDetails.sensor); }}
      >
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[1.0, 0.06, 0.5]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.3} />
        </mesh>
        {/* Transmitter & Receiver Barrels */}
        <mesh position={[-0.22, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.25, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} />
        </mesh>
        <mesh position={[0.22, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.25, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} />
        </mesh>
      </group>

      {/* 3. Signal Processing Logic IC Block */}
      <group position={[0.6, 0.15, 0]}>
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('Kalman Signal Processing IC'); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHoveredComponent(null); document.body.style.cursor = 'auto'; }}
          onClick={(e) => { e.stopPropagation(); onSelectComponent(componentDetails.logic); }}
        >
          <boxGeometry args={[0.9, 0.1, 0.9]} />
          <meshStandardMaterial 
            color={hoveredComponent?.includes('Kalman') ? '#312e81' : '#0f172a'} 
            emissive={hoveredComponent?.includes('Kalman') ? '#818cf8' : '#000000'}
            emissiveIntensity={0.6}
            roughness={0.3} 
          />
        </mesh>
      </group>

      {/* 4. Output Module (Piezo & OLED) */}
      <group 
        position={[1.4, 0.18, -0.6]}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('Piezo & OLED Output Module'); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHoveredComponent(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); onSelectComponent(componentDetails.output); }}
      >
        <mesh>
          <cylinderGeometry args={[0.28, 0.28, 0.18, 20]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* 5. Power Rail & Status LED Indicators */}
      <group 
        position={[1.4, 0.12, -1.0]}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('Power & Status LED Indicators'); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHoveredComponent(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); onSelectComponent(componentDetails.power); }}
      >
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.9} />
        </mesh>
        <pointLight color="#10b981" intensity={0.5} distance={1} />
      </group>

      {/* Interactive Tooltip Label Overlay */}
      {hoveredComponent && (
        <Html position={[0, 0.85, 0]} center pointerEvents="none">
          <div className="px-3 py-1.5 rounded-lg bg-dark-950/95 border border-primary-500/80 text-primary-400 font-mono text-xs shadow-2xl whitespace-nowrap backdrop-blur-md flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span className="font-bold">{hoveredComponent}</span>
            <span className="text-[10px] text-gray-400">(Click for ECE concept)</span>
          </div>
        </Html>
      )}
    </group>
  );
}

export function PCB3DScene() {
  const [selectedComponent, setSelectedComponent] = useState<ComponentDetail | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedComponent(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full h-[260px] xs:h-[300px] sm:h-[340px] md:h-[400px] relative">
      <Canvas 
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 2.5, 4.5], fov: 45 }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#00f0ff" />
        
        <Suspense fallback={
          <Html center font-mono className="text-xs text-primary-400 font-mono">
            LOADING 3D PCB...
          </Html>
        }>
          <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.4}>
            <PCBBoardModel onSelectComponent={(comp) => setSelectedComponent(comp)} />
          </Float>
        </Suspense>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2} 
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>

      {/* HTML Modal Information Overlay */}
      {selectedComponent && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-dark-950/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedComponent(null)}
        >
          <div 
            className="glass-card max-w-lg w-full p-4 sm:p-6 rounded-2xl border border-primary-500/40 shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedComponent(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400">
                {selectedComponent.id === 'esp32' && <Cpu className="w-5 h-5" />}
                {selectedComponent.id === 'sensor' && <Radio className="w-5 h-5" />}
                {selectedComponent.id === 'logic' && <Activity className="w-5 h-5" />}
                {selectedComponent.id === 'output' && <Zap className="w-5 h-5" />}
                {selectedComponent.id === 'power' && <Zap className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[10px] font-mono text-primary-400 uppercase tracking-widest block">
                  ECE HARDWARE DATASHEET OVERLAY
                </span>
                <h3 className="text-xl font-bold text-white">{selectedComponent.name}</h3>
              </div>
            </div>

            <div className="space-y-3 font-sans">
              <div>
                <span className="text-xs font-mono text-gray-400 block uppercase">Component Type</span>
                <span className="text-sm font-mono text-cyan-400 font-semibold">{selectedComponent.type}</span>
              </div>

              <div>
                <span className="text-xs font-mono text-gray-400 block uppercase">Workbench Purpose</span>
                <p className="text-sm text-gray-300 leading-relaxed">{selectedComponent.purpose}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-dark-900/90 border border-primary-500/30 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-primary-400 font-bold uppercase">
                  <BookOpen className="w-4 h-4 text-primary-400" />
                  RELATED ECE ENGINEERING CONCEPT
                </div>
                <p className="text-xs font-mono text-gray-300 leading-relaxed">
                  {selectedComponent.eceConcept}
                </p>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedComponent(null)}
                className="px-4 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-mono text-xs font-semibold transition-colors"
              >
                Close Component Overlay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
