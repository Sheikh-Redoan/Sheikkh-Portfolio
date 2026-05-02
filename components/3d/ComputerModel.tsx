"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

export default function ComputerModel() {
  const { scene } = useGLTF("/Book.glb"); 
  const modelRef = useRef<THREE.Group>(null);
  const baseRotationY = Math.PI / 1.2;

  useEffect(() => {
    if (!scene) return;
    
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((mat) => {
              mat.needsUpdate = true;
              if ('metalness' in mat) mat.metalness = 0.1;
              if ('roughness' in mat) mat.roughness = 0.8;
            });
          } else {
            mesh.material.needsUpdate = true;
            if ('metalness' in mesh.material) mesh.material.metalness = 0.1;
            if ('roughness' in mesh.material) mesh.material.roughness = 0.8;
          }
        }
        
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state) => {
    if (!modelRef.current) return;
    
    const targetX = baseRotationY + (state.pointer.x * Math.PI) / 6;
    const targetY = (state.pointer.y * Math.PI) / 8;
    
    const time = state.clock.elapsedTime;
    const idleY = Math.sin(time * 0.5) * 0.1;
    const idleX = Math.cos(time * 0.5) * 0.05;

    modelRef.current.rotation.y = THREE.MathUtils.lerp(modelRef.current.rotation.y, targetX + idleY, 0.05);
    modelRef.current.rotation.x = THREE.MathUtils.lerp(modelRef.current.rotation.x, -targetY + idleX, 0.05);
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-10, 5, -5]} intensity={0.6} />
      <pointLight position={[0, 5, 0]} intensity={0.5} />
      
      <Environment preset="city" />
      
      <Float 
        speed={2} 
        rotationIntensity={0.2} 
        floatIntensity={1.5}
        floatingRange={[-0.1, 0.1]}
      >
        <group ref={modelRef}>
          <primitive 
            object={scene} 
            scale={4} 
            position={[0, -0.5, 0]} 
            rotation={[0, baseRotationY, 0]} 
          />
        </group>
      </Float>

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