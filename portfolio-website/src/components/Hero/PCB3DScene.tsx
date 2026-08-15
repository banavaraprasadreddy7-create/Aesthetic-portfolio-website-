import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Html } from '@react-three/drei';
import { useRef, useState, Suspense } from 'react';
import * as THREE from 'three';

function PCBBoardModel() {
  const boardRef = useRef<THREE.Group>(null);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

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
          color="#d97706" // Copper trace
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Main ESP32 Microcontroller IC Chip */}
      <group position={[-0.6, 0.15, 0]}>
        {/* IC Package Base */}
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('ESP32-S3 Microcontroller (240MHz Dual Core)'); }}
          onPointerOut={() => setHoveredComponent(null)}
        >
          <boxGeometry args={[1.8, 0.12, 1.4]} />
          <meshStandardMaterial 
            color={hoveredComponent?.includes('ESP32') ? '#1e293b' : '#0f172a'} 
            roughness={0.2} 
            metalness={0.5} 
          />
        </mesh>

        {/* Metallic RF Shield Top */}
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[1.6, 0.04, 1.2]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.1} metalness={0.9} />
        </mesh>

        {/* IC Pin Legs (Left Side) */}
        {[-0.5, -0.25, 0, 0.25, 0.5].map((z, idx) => (
          <mesh key={`pin-l-${idx}`} position={[-0.95, -0.02, z]}>
            <boxGeometry args={[0.2, 0.05, 0.08]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.1} />
          </mesh>
        ))}

        {/* IC Pin Legs (Right Side) */}
        {[-0.5, -0.25, 0, 0.25, 0.5].map((z, idx) => (
          <mesh key={`pin-r-${idx}`} position={[0.95, -0.02, z]}>
            <boxGeometry args={[0.2, 0.05, 0.08]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.1} />
          </mesh>
        ))}
      </group>

      {/* Status LED Indicators */}
      {/* Power LED (Green) */}
      <group position={[1.4, 0.12, -1.0]}>
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('POWER LED (3.3V System Rail)'); }}
          onPointerOut={() => setHoveredComponent(null)}
        >
          <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.8} />
        </mesh>
        <pointLight color="#10b981" intensity={0.5} distance={1} />
      </group>

      {/* RX/TX Data Pulse LED (Cyan) */}
      <group position={[1.4, 0.12, -0.6]}>
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('UART TX/RX Data Pulse'); }}
          onPointerOut={() => setHoveredComponent(null)}
        >
          <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.9} />
        </mesh>
        <pointLight color="#00f0ff" intensity={0.6} distance={1} />
      </group>

      {/* GPIO Output LED (Orange) */}
      <group position={[1.4, 0.12, -0.2]}>
        <mesh 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredComponent('GPIO18 PWM Status Indicator'); }}
          onPointerOut={() => setHoveredComponent(null)}
        >
          <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.9} />
        </mesh>
        <pointLight color="#f97316" intensity={0.6} distance={1} />
      </group>

      {/* Passives: SMD Resistors & Capacitors */}
      {[
        [-0.4, 0.8], [0.2, 0.8], [0.8, 0.8],
        [-0.4, -0.8], [0.2, -0.8], [0.8, -0.8]
      ].map(([x, z], idx) => (
        <group key={`smd-${idx}`} position={[x, 0.1, z]}>
          <mesh>
            <boxGeometry args={[0.25, 0.08, 0.14]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#1e293b' : '#b45309'} roughness={0.4} />
          </mesh>
          <mesh position={[-0.11, 0, 0]}>
            <boxGeometry args={[0.05, 0.09, 0.15]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
          </mesh>
          <mesh position={[0.11, 0, 0]}>
            <boxGeometry args={[0.05, 0.09, 0.15]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Golden Pin Header Rows on Board Edges */}
      {[-1.8, -1.5, -1.2, -0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((x, idx) => (
        <group key={`header-pin-${idx}`} position={[x, 0.2, 1.35]}>
          <mesh>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Interactive Tooltip Overlay inside 3D Scene */}
      {hoveredComponent && (
        <Html position={[0, 0.8, 0]} center pointerEvents="none">
          <div className="px-3 py-1.5 rounded-lg bg-dark-950/90 border border-primary-500/60 text-primary-400 font-mono text-xs shadow-2xl whitespace-nowrap backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-2 animate-pulse" />
            {hoveredComponent}
          </div>
        </Html>
      )}
    </group>
  );
}

export function PCB3DScene() {
  return (
    <div className="w-full h-[320px] md:h-[400px] relative">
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
            <PCBBoardModel />
          </Float>
        </Suspense>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2} 
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}
