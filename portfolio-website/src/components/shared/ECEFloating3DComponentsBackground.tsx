import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';

// 3D Resistor Component
function Resistor3D({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Lead Wires */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Resistor Body */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.8, 16]} />
        <meshStandardMaterial color="#d97706" roughness={0.3} />
      </mesh>
      {/* Color Bands */}
      {[-0.25, -0.1, 0.05, 0.25].map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.165, 0.165, 0.06, 16]} />
          <meshStandardMaterial
            color={idx === 0 ? '#ef4444' : idx === 1 ? '#3b82f6' : idx === 2 ? '#10b981' : '#eab308'}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3D Capacitor Component
function Capacitor3D({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Can Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.9, 24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Metallic Top Cap */}
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.04, 24]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Lead Pins */}
      <mesh position={[-0.1, -0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} />
      </mesh>
      <mesh position={[0.1, -0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} />
      </mesh>
    </group>
  );
}

// 3D ESP32 IC Chip Component
function ICChip3D({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Package */}
      <mesh>
        <boxGeometry args={[1.4, 0.15, 1.4]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.6} />
      </mesh>
      {/* Metallic Shield Cap */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.2, 0.03, 1.2]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Pins */}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((z, idx) => (
        <group key={idx}>
          <mesh position={[-0.75, -0.02, z]}>
            <boxGeometry args={[0.15, 0.04, 0.08]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
          </mesh>
          <mesh position={[0.75, -0.02, z]}>
            <boxGeometry args={[0.15, 0.04, 0.08]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 3D Glowing LED Diode Component
function LED3D({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.4, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} transparent opacity={0.85} />
      </mesh>
      <pointLight color={color} intensity={1.5} distance={3} />
    </group>
  );
}

// Main 3D Floating Components Scene
function ECEFloatingComponentsScene() {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (sceneRef.current) {
      sceneRef.current.rotation.y = time * 0.03;
      sceneRef.current.rotation.x = Math.sin(time * 0.02) * 0.04;
    }
  });

  const components = useMemo(() => {
    return [
      { type: 'ic', pos: [-6, 3, -6], rot: [0.4, 0.5, 0.2] },
      { type: 'ic', pos: [6, -2, -5], rot: [-0.3, 0.8, -0.1] },
      { type: 'cap', pos: [4, 4, -7], rot: [0.8, -0.4, 0.5] },
      { type: 'cap', pos: [-5, -3, -6], rot: [-0.6, 0.2, -0.4] },
      { type: 'resistor', pos: [-3, 5, -8], rot: [0.2, 0.9, 0.6] },
      { type: 'resistor', pos: [5, 2, -8], rot: [-0.5, -0.3, 0.7] },
      { type: 'resistor', pos: [0, -4, -6], rot: [0.3, 0.2, -0.8] },
      { type: 'led', pos: [-4, -1, -5], color: '#00f0ff' },
      { type: 'led', pos: [3, -4, -5], color: '#f97316' },
      { type: 'led', pos: [-2, 3, -5], color: '#10b981' },
      { type: 'led', pos: [5, 4, -6], color: '#a855f7' },
    ];
  }, []);

  return (
    <group ref={sceneRef}>
      <Stars radius={80} depth={50} count={2000} factor={3} saturation={0} fade speed={1} />

      {components.map((comp, idx) => {
        if (comp.type === 'ic') {
          return (
            <Float key={idx} speed={1.5} rotationIntensity={0.6} floatIntensity={0.8}>
              <ICChip3D position={comp.pos as [number, number, number]} rotation={comp.rot as [number, number, number]} />
            </Float>
          );
        }
        if (comp.type === 'cap') {
          return (
            <Float key={idx} speed={1.8} rotationIntensity={0.8} floatIntensity={0.6}>
              <Capacitor3D position={comp.pos as [number, number, number]} rotation={comp.rot as [number, number, number]} />
            </Float>
          );
        }
        if (comp.type === 'resistor') {
          return (
            <Float key={idx} speed={2} rotationIntensity={0.9} floatIntensity={0.7}>
              <Resistor3D position={comp.pos as [number, number, number]} rotation={comp.rot as [number, number, number]} />
            </Float>
          );
        }
        if (comp.type === 'led') {
          return (
            <Float key={idx} speed={1.6} rotationIntensity={0.5} floatIntensity={0.9}>
              <LED3D position={comp.pos as [number, number, number]} color={comp.color!} />
            </Float>
          );
        }
        return null;
      })}
    </group>
  );
}

export function ECEFloating3DComponentsBackground() {
  return (
    <div className="fixed inset-0 z-[-15] pointer-events-none w-full h-full bg-dark-950">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 7], fov: 60 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <pointLight position={[-10, -10, -5]} color="#00f0ff" intensity={1} />

        <Suspense fallback={null}>
          <ECEFloatingComponentsScene />
        </Suspense>
      </Canvas>

      {/* Dark Overlay for Portfolio Content Readability */}
      <div className="absolute inset-0 bg-dark-950/75 pointer-events-none" />
    </div>
  );
}
