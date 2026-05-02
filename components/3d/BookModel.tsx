"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

export default function BookModel() {
  const { scene } = useGLTF("/Book.glb");
  const modelRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!modelRef.current) return;
    
    const time = state.clock.elapsedTime;
    modelRef.current.rotation.y = Math.sin(time * 0.3) * 0.2;
    modelRef.current.rotation.x = Math.cos(time * 0.2) * 0.1;
  });

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <directionalLight position={[-10, 5, -5]} intensity={0.8} />
      <pointLight position={[0, 5, 0]} intensity={0.7} />
      
      <Environment preset="sunset" />
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <group ref={modelRef}>
          <primitive object={scene} scale={5} position={[0, .5, 0]} />
        </group>
      </Float>

      <ContactShadows 
        position={[0, -2, 0]} 
        opacity={0.5} 
        scale={20} 
        blur={2} 
        far={4} 
      />
    </>
  );
}

useGLTF.preload("/Book.glb");
