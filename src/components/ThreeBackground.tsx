import { Canvas, useFrame } from "@react-three/fiber";
import { Cloud, Clouds, Environment, Float, Sparkles, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { HookahSilhouette } from "./HookahSilhouette";

function Smoke() {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.05;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 2;
    }
  });

  return (
    <group ref={ref}>
      <Clouds material={THREE.MeshLambertMaterial} limit={400} range={10}>
        <Cloud seed={1} bounds={[10, 5, 10]} color="#4a0404" volume={15} opacity={0.4} position={[5, -5, -5]} speed={0.2} />
        <Cloud seed={2} bounds={[15, 10, 15]} color="#ff914d" volume={20} opacity={0.2} position={[-5, 5, -8]} speed={0.1} />
        <Cloud seed={3} bounds={[20, 10, 20]} color="#c92a2a" volume={30} opacity={0.3} position={[0, -2, -10]} speed={0.15} />
      </Clouds>
    </group>
  );
}

function Particles() {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Sparkles count={300} scale={15} size={3} speed={0.4} opacity={0.5} color="#ff914d" />
    </Float>
  );
}

function HookahWithSmoke() {
  const smokeRef = useRef<THREE.Group>(null);

  useFrame(() => {
    // Scroll progress from 15vh to 35vh
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (scrollY - vh * 0.15) / (vh * 0.2)));
    
    // Scale smoke based on scroll progress
    if (smokeRef.current) {
      // We scale the group to simulate smoke expanding/becoming denser
      smokeRef.current.scale.setScalar(0.1 + progress * 1.5);
      // Optional: hide smoke completely if progress is 0
      smokeRef.current.visible = progress > 0.05;
      
      // The smoke group moves slightly up
      smokeRef.current.position.y = -2 + progress * 2;
    }
  });

  return (
    <group position={[4, -1, 0]}>
      {/* The Hookah */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <HookahSilhouette />
      </Float>

      {/* Localized Smoke over Hookah */}
      <group ref={smokeRef}>
        <Clouds material={THREE.MeshLambertMaterial} limit={100} range={5}>
          <Cloud seed={4} bounds={[3, 5, 3]} color="#ff914d" volume={8} opacity={0.4} position={[0, 0, 0]} speed={0.4} />
          <Cloud seed={5} bounds={[4, 6, 4]} color="#c92a2a" volume={12} opacity={0.3} position={[0, 2, 1]} speed={0.5} />
        </Clouds>
      </group>
    </group>
  );
}

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-[#050505] pointer-events-none">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
        <ambientLight intensity={0.5} color="#c92a2a" />
        <pointLight position={[10, 10, 10]} intensity={2} color="#ff914d" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#c92a2a" />
        
        <Suspense fallback={null}>
          <Smoke />
          <HookahWithSmoke />
          <Particles />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/10 to-[#050505] z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-transparent to-[#050505]/20 z-10 pointer-events-none" />
    </div>
  );
}
