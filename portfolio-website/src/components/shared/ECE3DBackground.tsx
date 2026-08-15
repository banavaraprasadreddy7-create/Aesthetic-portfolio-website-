import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface ECE3DBackgroundProps {
  is3DMode?: boolean;
}

function DenseMotherboardScene() {
  const sceneGroup = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);

  // Generate dense parallel PCB trace buses (matching reference image)
  const { traceBusGeometries, pulsePaths } = useMemo(() => {
    const paths: THREE.Vector3[][] = [];
    const busLines: THREE.Vector3[][] = [];

    // Create 4 main cardinal trace corridors (North, South, East, West)
    const directions = [
      { dx: 0, dz: -1 }, // North
      { dx: 0, dz: 1 },  // South
      { dx: 1, dz: 0 },  // East
      { dx: -1, dz: 0 }, // West
    ];

    directions.forEach((dir) => {
      // 8 parallel trace channels per direction
      for (let lane = -4; lane <= 4; lane++) {
        if (lane === 0) continue;
        const laneOffset = lane * 0.22;
        
        let start: THREE.Vector3;
        let mid1: THREE.Vector3;
        let mid2: THREE.Vector3;
        let end: THREE.Vector3;

        const isHorizontal = dir.dx !== 0;

        if (isHorizontal) {
          const startX = dir.dx * 1.8;
          const startZ = laneOffset;
          const turnDist = 3.5 + Math.abs(lane) * 0.4;
          const finalDist = 12 + Math.abs(lane) * 0.5;

          start = new THREE.Vector3(startX, 0.05, startZ);
          mid1 = new THREE.Vector3(dir.dx * turnDist, 0.05, startZ);
          // 45-degree angle turn
          const turnZ = startZ + (lane > 0 ? 1.5 : -1.5);
          mid2 = new THREE.Vector3(dir.dx * (turnDist + 1.5), 0.05, turnZ);
          end = new THREE.Vector3(dir.dx * finalDist, 0.05, turnZ);
        } else {
          const startX = laneOffset;
          const startZ = dir.dz * 1.8;
          const turnDist = 3.5 + Math.abs(lane) * 0.4;
          const finalDist = 12 + Math.abs(lane) * 0.5;

          start = new THREE.Vector3(startX, 0.05, startZ);
          mid1 = new THREE.Vector3(startX, 0.05, dir.dz * turnDist);
          // 45-degree angle turn
          const turnX = startX + (lane > 0 ? 1.5 : -1.5);
          mid2 = new THREE.Vector3(turnX, 0.05, dir.dz * (turnDist + 1.5));
          end = new THREE.Vector3(turnX, 0.05, dir.dz * finalDist);
        }

        busLines.push([start, mid1, mid2, end]);
        paths.push([start, mid1, mid2, end]);
      }
    });

    // Convert vector paths to Tube Geometries
    const geometries = busLines.map(line => {
      const curve = new THREE.CatmullRomCurve3(line);
      return new THREE.TubeGeometry(curve, 32, 0.035, 6, false);
    });

    return { traceBusGeometries: geometries, pulsePaths: paths };
  }, []);

  // Instanced light pulses setup
  const pulseCount = 100;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulseState = useMemo(() => {
    return Array.from({ length: pulseCount }, (_, i) => ({
      pathIdx: Math.floor(pseudoRandom(i * 4 + 1) * pulsePaths.length),
      progress: pseudoRandom(i * 4 + 2),
      speed: 0.004 + pseudoRandom(i * 4 + 3) * 0.006,
      scale: 0.07 + pseudoRandom(i * 4 + 4) * 0.04
    }));
  }, [pulsePaths]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Subtle 3D perspective camera motion
    if (sceneGroup.current) {
      sceneGroup.current.rotation.y = Math.sin(time * 0.04) * 0.05;
      sceneGroup.current.rotation.x = -0.65 + Math.cos(time * 0.03) * 0.02;
    }

    // Animate glowing cyan energy pulses along parallel trace channels
    if (pulsesRef.current) {
      pulseState.forEach((p, i) => {
        p.progress = (p.progress + p.speed) % 1;
        const line = pulsePaths[p.pathIdx];

        const pos = new THREE.Vector3();
        if (p.progress < 0.33) {
          const t = p.progress / 0.33;
          pos.lerpVectors(line[0], line[1], t);
        } else if (p.progress < 0.66) {
          const t = (p.progress - 0.33) / 0.33;
          pos.lerpVectors(line[1], line[2], t);
        } else {
          const t = (p.progress - 0.66) / 0.34;
          pos.lerpVectors(line[2], line[3], t);
        }

        dummy.position.copy(pos);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={sceneGroup} position={[0, -1.0, -2.5]}>
      {/* Dark Metallic PCB Substrate Base Plane */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[32, 32]} />
        <meshStandardMaterial color="#040914" roughness={0.25} metalness={0.9} />
      </mesh>

      {/* Grid Pattern Substrate */}
      <gridHelper args={[32, 64, '#00f0ff', '#0f172a']} position={[0, 0.01, 0]} />

      {/* Central Processor Unit IC Package */}
      <group position={[0, 0.18, 0]}>
        {/* Main QFP Body */}
        <mesh>
          <boxGeometry args={[3.4, 0.3, 3.4]} />
          <meshStandardMaterial color="#080e18" roughness={0.15} metalness={0.8} />
        </mesh>

        {/* Shiny Silver Cap */}
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[2.9, 0.05, 2.9]} />
          <meshStandardMaterial color="#1e293b" roughness={0.08} metalness={0.95} />
        </mesh>

        {/* Glowing Cyan Core Ring */}
        <mesh position={[0, 0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 0.96, 32]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* Metallic IC Pins */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const offset = -1.4 + idx * 0.187;
          return (
            <group key={`pin-${idx}`}>
              <mesh position={[-1.8, -0.05, offset]}>
                <boxGeometry args={[0.28, 0.06, 0.08]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.95} />
              </mesh>
              <mesh position={[1.8, -0.05, offset]}>
                <boxGeometry args={[0.28, 0.06, 0.08]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.95} />
              </mesh>
              <mesh position={[offset, -0.05, -1.8]}>
                <boxGeometry args={[0.08, 0.06, 0.28]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.95} />
              </mesh>
              <mesh position={[offset, -0.05, 1.8]}>
                <boxGeometry args={[0.08, 0.06, 0.28]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.95} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Render Dense Parallel Copper Trace Tubes */}
      {traceBusGeometries.map((geom, idx) => (
        <mesh key={`trace-tube-${idx}`} geometry={geom}>
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={2.0}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Instanced Neon Blue Energy Pulses */}
      <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulseCount]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#00f0ff" />
      </instancedMesh>

      {/* SMD Passives and Capacitors */}
      {Array.from({ length: 32 }).map((_, idx) => {
        const angle = (idx / 32) * Math.PI * 2;
        const dist = 5.5 + (idx % 4) * 1.8;
        const x = Math.cos(angle) * dist;
        const z = Math.sin(angle) * dist;

        return (
          <group key={`smd-${idx}`} position={[x, 0.15, z]}>
            <mesh>
              <boxGeometry args={[0.45, 0.12, 0.22]} />
              <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.7} />
            </mesh>
            <mesh position={[-0.2, 0, 0]}>
              <boxGeometry args={[0.08, 0.13, 0.23]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
            </mesh>
            <mesh position={[0.2, 0, 0]}>
              <boxGeometry args={[0.08, 0.13, 0.23]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
            </mesh>
          </group>
        );
      })}

      {/* Cyan Neon Accent Lighting */}
      <pointLight position={[0, 2.5, 0]} color="#00f0ff" intensity={5} distance={14} />
      <pointLight position={[-5, 4, -5]} color="#00f0ff" intensity={3} distance={12} />
      <pointLight position={[5, 4, 5]} color="#3b82f6" intensity={3} distance={12} />
    </group>
  );
}

export function ECE3DBackground({ is3DMode = true }: ECE3DBackgroundProps) {
  if (!is3DMode) return null;

  return (
    <div className="fixed inset-0 z-[-15] pointer-events-none w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 6, 8.5], fov: 48 }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} />

        <Suspense fallback={null}>
          <DenseMotherboardScene />
        </Suspense>
      </Canvas>

      {/* Subtle overlay for text contrast */}
      <div className="absolute inset-0 bg-dark-950/70 pointer-events-none" />
    </div>
  );
}
