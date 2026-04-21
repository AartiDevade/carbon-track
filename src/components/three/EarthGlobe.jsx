import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Rotating Earth sphere
function Earth({ emissionLevel = 0.5 }) {
  const meshRef = useRef();
  const atmosphereRef = useRef();
  const particlesRef = useRef();

  // Emission color: green (low) → red (high)
  const emissionColor = useMemo(() => {
    const r = Math.min(1, emissionLevel * 2);
    const g = Math.min(1, 2 - emissionLevel * 2);
    return new THREE.Color(r, g, 0.1);
  }, [emissionLevel]);

  // Random hotspot particles representing emission regions
  const particles = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi   = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 1.02 + Math.random() * 0.05;
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current)       meshRef.current.rotation.y       += delta * 0.12;
    if (atmosphereRef.current) atmosphereRef.current.rotation.y += delta * 0.08;
    if (particlesRef.current)  particlesRef.current.rotation.y  += delta * 0.12;
  });

  return (
    <group>
      {/* Earth core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          color="#1a4a3a"
          emissive="#0a2a1a"
          specular="#00ff88"
          shininess={40}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh ref={atmosphereRef} scale={[1.08, 1.08, 1.08]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhongMaterial
          color={emissionColor}
          transparent opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Emission heatmap particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={emissionColor}
          size={0.025}
          transparent opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// Grid rings
function GridRings() {
  const ringRef = useRef();
  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.x += delta * 0.05;
  });
  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[1.3, 1.35, 64]} />
      <meshBasicMaterial color="#00ff88" transparent opacity={0.15} side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function EarthGlobe({ emissionLevel = 0.5, height = 400 }) {
  return (
    <div style={{ width: '100%', height, borderRadius: 16, overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0, 2.8], fov: 50 }} gl={{ antialias: true }}>
        <color attach="background" args={['#020408']} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-3, -3, -3]} intensity={0.5} color="#00d4ff" />
        <pointLight position={[3, 3, 0]}   intensity={0.4} color="#00ff88" />

        <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
        <Earth emissionLevel={emissionLevel} />
        <GridRings />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
