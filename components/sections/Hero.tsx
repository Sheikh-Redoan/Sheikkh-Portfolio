"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
import { Canvas } from "@react-three/fiber";
import ComputerModel from "@/components/3d/ComputerModel";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [isLoaderDone, setIsLoaderDone] = useState(false);
  const bgImageWidth = 1920;

  useEffect(() => {
    const checkLoader = () => {
      const loaderStatus = document.querySelector('[data-loader-done="true"]');
      if (loaderStatus) {
        setIsLoaderDone(true);
      } else {
        setTimeout(checkLoader, 100);
      }
    };
    checkLoader();
  }, []);

  useGSAP(() => {
    if (!isLoaderDone) return;

    // Infinite background panning animation
    gsap.to(bgRef.current, {
      backgroundPositionX: `-${bgImageWidth}px`,
      duration: 20,
      ease: "none",
      repeat: -1,
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(".gsap-hero-card",
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.5)" }
    )
    .fromTo(".gsap-hero-text",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
      "-=0.4"
    )
    .fromTo(".gsap-hero-accent",
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(2)" },
      "-=0.2"
    )
    .fromTo(".gsap-canvas",
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8 },
      "-=0.6"
    );

  }, { scope: containerRef, dependencies: [isLoaderDone] });

  return (
    <div 
      ref={bgRef} 
      className="flex flex-col lg:flex-row items-center justify-between w-full min-h-screen py-24 px-4 lg:px-12 relative overflow-hidden" 
      style={{ 
        background: "url('/hero-bg.jpg') repeat-x center center", 
        backgroundSize: `${bgImageWidth}px 100%` 
      }}
    >
      <div ref={containerRef} className="contents">
      
      <div className="w-full lg:w-[50%] flex justify-center lg:justify-start z-20">
        <div 
          className="gsap-hero-card opacity-0 w-full max-w-[750px] bg-white border-[5px] border-black p-8 md:p-12 flex flex-col text-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]" 
          style={{ fontFamily: 'var(--font-comic-neue)' }}
        >
          <div className="flex flex-col gsap-hero-text opacity-0">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight uppercase">
              HI, I'M<br />SHEIKH REDOAN
            </h1>
            <span className="self-end text-xl md:text-3xl font-bold mt-2">
              [ cite : 1 ]
            </span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black mt-8 leading-[0.9] uppercase gsap-hero-text opacity-0">
            Front-end<br />Developer
          </h2>

          <h3 className="text-2xl md:text-4xl font-bold mt-12 leading-tight uppercase gsap-hero-text opacity-0">
            based in<br />DHAKA, BANGLADESH
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8">
            <div className="gsap-hero-accent opacity-0 flex flex-col items-center text-center gap-4">
              <div className="relative w-24 h-24 md:w-32 md:h-32">
                <Image src="/calendar.png" alt="Experience Calendar" fill className="object-contain" sizes="(max-width: 768px) 96px, 128px" />
              </div>
              <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
                1+ years<br />Experience
              </span>
            </div>

            <div className="gsap-hero-accent opacity-0 flex flex-col items-center text-center gap-4">
              <div className="relative w-28 h-24 md:w-36 md:h-32">
                <Image src="/tecnology.png" alt="React Next.js Stack" fill className="object-contain" sizes="(max-width: 768px) 112px, 144px" />
              </div>
              <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
                REACT /<br />NEXT.JS
              </span>
            </div>

            <div className="gsap-hero-accent opacity-0 flex flex-col items-center text-center gap-4">
              <div className="relative w-24 h-24 md:w-32 md:h-32">
                <Image src="/Skills.png" alt="Creative Coding Lightbulb" fill className="object-contain" sizes="(max-width: 768px) 96px, 128px" />
              </div>
              <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
                Creative<br />Coding
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="gsap-canvas opacity-0 w-full lg:w-[50%] h-[50vh] lg:h-[85vh] relative z-10 mt-12 lg:mt-0 cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 1, 6], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />
          
          <ComputerModel />
        </Canvas>
      </div>
      </div>

    </div>
  );
}
