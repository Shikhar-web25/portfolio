import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';

export default function AnimeCharacter() {
  const fallbackRef = useRef();

  useFrame((state) => {
    if (fallbackRef.current) {
      fallbackRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      fallbackRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[0, -1, 0]}>
        <FallbackShape fallbackRef={fallbackRef} />
      </group>
    </Float>
  );
}

function FallbackShape({ fallbackRef }) {
  return (
    <group ref={fallbackRef}>
      <mesh position={[0, 1, 0]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#7c3aed" wireframe emissive="#7c3aed" emissiveIntensity={2} />
      </mesh>
      <Html position={[0, 2.5, 0]} center className="pointer-events-none">
        <div className="system-window px-4 py-2 text-sm text-center min-w-[200px]">
          <span className="text-glow-cyan font-mono block">SYSTEM MESSAGE</span>
          <span className="text-xs text-gray-300">Place `character.glb` in /public to render your 3D anime character here.</span>
        </div>
      </Html>
    </group>
  );
}
