"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from(".hero-text", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    }).from(".hero-accent", {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)",
    }, "-=0.5");
  }, { scope: container });

  return (
    <div ref={container} className="flex flex-col items-center justify-center min-h-[80vh] px-8">
      <div className="max-w-3xl text-center">
        <h1 className="hero-text text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          Building <span className="text-cyan-500">Digital</span> Experiences.
        </h1>
        <p className="hero-text text-lg text-zinc-400 mb-8 max-w-xl mx-auto">
          Frontend architecture, interactive 3D elements, and pixel-perfect design.
        </p>
        <div className="hero-accent">
          <button className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-colors">
            View My Projects
          </button>
        </div>
      </div>
    </div>
  );
}
