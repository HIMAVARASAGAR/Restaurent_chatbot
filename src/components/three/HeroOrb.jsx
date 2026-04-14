import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroOrb() {
  const meshRef = useRef(null);
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    timeRef.current += delta;
    if (!meshRef.current) return;
    // Gentle auto-rotation
    meshRef.current.rotation.x = Math.sin(timeRef.current * 0.3) * 0.15;
    meshRef.current.rotation.y += delta * 0.12;
    // Mouse parallax
    const { pointer } = state;
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, pointer.x * 0.4, 0.04);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, pointer.y * 0.2, 0.04);
  });

  return (
    <Sphere ref={meshRef} args={[1, 128, 128]}>
      <MeshDistortMaterial
        color="#b8860b"
        attach="material"
        distort={0.38}
        speed={1.8}
        roughness={0.05}
        metalness={0.92}
        emissive="#3d2800"
        emissiveIntensity={0.4}
      />
    </Sphere>
  );
}
