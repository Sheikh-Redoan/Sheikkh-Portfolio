"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

export default function ComputerModel() {
  // Replace with your actual model path
  const { scene } = useGLTF("/Book.glb"); 
  const modelRef = useRef<THREE.Group>(null);

  // The base rotation: 45 degrees in radians
  const baseRotationY = Math.PI / 1.2;

  useFrame((state) => {
    if (!modelRef.current) return;
    
    // 1. Mouse Tracking: Calculate target rotation based on pointer
    // We add the baseRotationY so it centers around that 45-degree angle
    const targetX = baseRotationY + (state.pointer.x * Math.PI) / 6;
    const targetY = (state.pointer.y * Math.PI) / 8;
    
    // 2. Idle Animation: Add a subtle continuous breathing/swaying effect using the clock
    const idleY = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    const idleX = Math.cos(state.clock.elapsedTime * 0.5) * 0.05;

    // Apply smooth interpolation (lerp) combining mouse target and idle animation
    modelRef.current.rotation.y = THREE.MathUtils.lerp(modelRef.current.rotation.y, targetX + idleY, 0.05);
    modelRef.current.rotation.x = THREE.MathUtils.lerp(modelRef.current.rotation.x, -targetY + idleX, 0.05);
  });

  return (
    <>
      <Environment preset="city" />
      
      {/* 
        Float adds a lively hovering effect. 
        Adjust speed and intensity to match your desired vibe.
      */}
      <Float 
        speed={2} 
        rotationIntensity={0.2} 
        floatIntensity={1.5}
        floatingRange={[-0.1, 0.1]}
      >
        <group ref={modelRef}>
          {/* Ensure the initial rotation is set here as a fallback */}
          <primitive 
            object={scene} 
            scale={4} 
            position={[0, 0, 0]} 
            rotation={[0, baseRotationY, 0]} 
          />
        </group>
      </Float>

      {/* 
        Comic-Style Shadow:
        - blur={0.2} keeps the edges hard/sharp
        - opacity={0.8} makes it dark and bold
        - scale={10} ensures it covers enough ground 
      */}
      <ContactShadows 
        position={[0, -2, 0]} 
        opacity={0.85} 
        scale={10} 
        blur={0.2} 
        far={10} 
        color="#000000"
      />
    </>
  );
}

useGLTF.preload("/Book.glb");