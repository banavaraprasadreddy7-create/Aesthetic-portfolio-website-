import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingShapes() {
  const mesh = useRef<THREE.Mesh>(null);
  const secondaryMesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
    if (secondaryMesh.current) {
      secondaryMesh.current.rotation.x = state.clock.getElapsedTime() * -0.1;
      secondaryMesh.current.rotation.y = state.clock.getElapsedTime() * -0.15;
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={mesh} position={[5, 2, -10]}>
          <icosahedronGeometry args={[2, 1]} />
          <meshStandardMaterial 
            color="#f97316" 
            wireframe 
            transparent
            opacity={0.2}
          />
        </mesh>
      </Float>
      
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <mesh ref={secondaryMesh} position={[-6, -3, -8]}>
          <torusKnotGeometry args={[1.5, 0.4, 128, 16]} />
          <meshStandardMaterial 
            color="#3b82f6" 
            wireframe 
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>
    </>
  );
}

export function Background3D() {
  return (
    <div className="fixed inset-0 z-[-5] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
