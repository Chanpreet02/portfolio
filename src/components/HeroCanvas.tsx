import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const FloatingGeometry: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  const primaryColor = useMemo(() => (theme === 'dark' ? '#00E5D4' : '#008F85'), [theme]);
  const secondaryColor = useMemo(() => (theme === 'dark' ? '#FF8A4C' : '#D95D24'), [theme]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.2,
        0.04
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.24;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} color={primaryColor} />
      <pointLight position={[-4, -3, 2]} intensity={0.8} color={secondaryColor} />

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.65}>
        <group ref={groupRef} position={[1.4, 0.1, 0]}>
          <mesh>
            <icosahedronGeometry args={[1.55, 1]} />
            <meshStandardMaterial
              color={primaryColor}
              wireframe
              transparent
              opacity={theme === 'dark' ? 0.28 : 0.34}
            />
          </mesh>

          <mesh scale={0.78}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={secondaryColor}
              wireframe
              transparent
              opacity={0.32}
            />
          </mesh>

          <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.4, 0]}>
            <torusGeometry args={[2.15, 0.015, 12, 72]} />
            <meshBasicMaterial color={primaryColor} transparent opacity={0.35} />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={36}
        scale={[9, 5, 4]}
        size={1.6}
        speed={0.25}
        opacity={theme === 'dark' ? 0.45 : 0.3}
        color={primaryColor}
      />
    </>
  );
};

interface HeroCanvasProps {
  theme: 'dark' | 'light';
}

const HeroCanvas: React.FC<HeroCanvasProps> = ({ theme }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <FloatingGeometry theme={theme} />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
