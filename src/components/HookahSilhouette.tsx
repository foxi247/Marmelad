import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MeshDistortMaterial } from "@react-three/drei";

export function HookahSilhouette() {
  const groupRef = useRef<THREE.Group>(null);
  
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#ff914d",
    emissive: "#c92a2a",
    emissiveIntensity: 0.2,
    roughness: 0.1,
    metalness: 0.9,
    clearcoat: 1,
    transparent: true,
    opacity: 0.9,
  }), []);

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#050505",
    emissive: "#4a0404",
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.8,
    transmission: 0.9,
    ior: 1.5,
    thickness: 2,
    transparent: true,
  }), []);

  const coalDistortRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Base floating rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 - 2;

      // Calculate scroll progress (15vh to 35vh is 0 to 1)
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (scrollY - vh * 0.15) / (vh * 0.2)));
      
      // Dissolve effect
      const inverted = 1 - progress;
      
      // Update materials
      material.opacity = 0.9 * inverted;
      material.roughness = 0.1 + progress * 0.9; // gets rougher/blurrier
      
      glassMaterial.opacity = inverted;
      glassMaterial.transmission = 0.9 * inverted;
      glassMaterial.roughness = 0.2 + progress * 0.8;
      
      if (coalDistortRef.current) {
        coalDistortRef.current.opacity = inverted;
      }
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* Base / Flask */}
      <mesh position={[0, 0, 0]} material={glassMaterial}>
        <sphereGeometry args={[1.5, 64, 64, 0, Math.PI * 2, 0, Math.PI / 1.5]} />
      </mesh>
      
      {/* Flask Neck */}
      <mesh position={[0, 1.2, 0]} material={glassMaterial}>
        <cylinderGeometry args={[0.5, 1.2, 1, 32]} />
      </mesh>

      {/* Stem */}
      <mesh position={[0, 3, 0]} material={material}>
        <cylinderGeometry args={[0.2, 0.4, 3, 32]} />
      </mesh>
      
      {/* Stem details */}
      <mesh position={[0, 2, 0]} material={material}>
        <torusGeometry args={[0.5, 0.1, 16, 32]} />
      </mesh>
      <mesh position={[0, 3.5, 0]} material={material}>
        <torusGeometry args={[0.4, 0.1, 16, 32]} />
      </mesh>

      {/* Tray */}
      <mesh position={[0, 4.6, 0]} material={material}>
        <cylinderGeometry args={[1.2, 1.2, 0.1, 32]} />
      </mesh>

      {/* Bowl */}
      <mesh position={[0, 5, 0]} material={material}>
        <cylinderGeometry args={[0.6, 0.3, 0.8, 32]} />
      </mesh>
      
      {/* Glowing coal */}
      <mesh position={[0, 5.5, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <MeshDistortMaterial
          ref={coalDistortRef}
          color="#ff4d00"
          emissive="#ff0000"
          emissiveIntensity={2}
          distort={0.4}
          speed={3}
          transparent={true}
        />
      </mesh>

      {/* Hose port */}
      <mesh position={[0.6, 1.8, 0]} rotation={[0, 0, Math.PI / 4]} material={material}>
        <cylinderGeometry args={[0.15, 0.2, 0.8, 16]} />
      </mesh>
    </group>
  );
}
