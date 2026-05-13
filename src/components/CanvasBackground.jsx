import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

function ShadowAura(props) {
  const ref = useRef();
  const starsRef = useRef();
  const { mouse } = useThree();
  
  const sphere = useMemo(() => {
    const positions = random.inSphere(new Float32Array(2000), { radius: 5 });
    for(let i=1; i<positions.length; i+=3) {
      if(positions[i] > 1) positions[i] *= 0.5;
    }
    return positions;
  }, []);

  const cyanSphere = useMemo(() => {
    return random.inSphere(new Float32Array(1000), { radius: 4 });
  }, []);

  const stars = useMemo(() => {
    return random.inSphere(new Float32Array(3000), { radius: 15 });
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta / 15;
      ref.current.position.y += Math.sin(state.clock.elapsedTime) * 0.001;
      
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouse.y * 0.2, 0.05);
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouse.x * 0.2, 0.05);
    }
    if (starsRef.current) {
      starsRef.current.rotation.y += delta / 50;
      starsRef.current.rotation.x += delta / 100;
    }
  });

  return (
    <group rotation={[0, 0, 0]} position={[0, -1, -2]}>
      <Points ref={starsRef} positions={stars} stride={3} frustumCulled={false}>
        <PointMaterial 
          transparent 
          color="#ffffff" 
          size={0.02} 
          sizeAttenuation={true} 
          depthWrite={false} 
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#7c3aed"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      <Points positions={cyanSphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00e5ff"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function ParticleVortex() {
  const ref = useRef();
  
  // Create a very dense spiral galaxy effect
  const points = useMemo(() => {
    const count = 6000; // High density
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 0.015; // Tighter spiral
      const radius = 0.1 + i * 0.0004;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.6; // Faster rotation
    }
  });

  return (
    <group position={[0, 0, -3]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00e5ff"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      <pointLight intensity={2} color="#00e5ff" distance={6} />
    </group>
  );
}

function EnergyFragments() {
  const count = 15;
  const ref = useRef([]);

  useFrame((state) => {
    ref.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.rotation.y += 0.01;
        mesh.rotation.x += 0.005;
        mesh.position.y += Math.sin(state.clock.elapsedTime + i) * 0.002;
      }
    });
  });

  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (ref.current[i] = el)}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 5 - 2,
          ]}
        >
          <tetrahedronGeometry args={[0.08, 0]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#00e5ff" : "#7c3aed"} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent() {
  const { camera } = useThree();

  useFrame((state) => {
    const scrollY = window.scrollY;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 + scrollY * 0.004, 0.1);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -scrollY * 0.001, 0.1);
  });

  return (
    <>
      <ShadowAura />
      <ParticleVortex />
      <EnergyFragments />
    </>
  );
}

export default function CanvasBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <fog attach="fog" args={["#020617", 1, 15]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00e5ff" />
        <directionalLight position={[-10, 10, -5]} intensity={1} color="#7c3aed" />
        
        <SceneContent />
      </Canvas>
    </div>
  );
}
