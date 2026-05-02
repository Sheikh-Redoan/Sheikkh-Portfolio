"use client";

import { useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);


  return (
    <div ref={container} className="flex items-center justify-center gap-8 w-full min-h-screen py-12 px-4" style={{background: "url('/hero-bg.jpg') no-repeat center center", backgroundSize: "cover"}}>
      <div className="w-full max-w-[650px] mx-auto bg-white border-[5px] border-black p-8 md:p-12 flex flex-col text-black relative z-10" style={{fontFamily: 'var(--font-comic-neue)'}}>
        
        <div className="flex flex-col hero-text">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight uppercase">
            HI, I'M<br />SHEIKH REDOAN
          </h1>
          <span className="self-end text-xl md:text-3xl font-bold mt-2">
            [ cite : 1 ]
          </span>
        </div>

        <h2 className="text-6xl md:text-8xl font-black mt-8 leading-[0.9] uppercase hero-text">
          Front-end<br />Developer
        </h2>

        <h3 className="text-2xl md:text-4xl font-bold mt-12 leading-tight uppercase hero-text">
          based in<br />DHAKA, BANGLADESH
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 hero-accent">
          
          <div className="flex flex-col items-center text-center gap-4">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image 
                src="/calendar.png" 
                alt="Experience Calendar" 
                fill 
                className="object-contain"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
              1+ years<br />Experience
            </span>
          </div>

          <div className="flex flex-col items-center text-center gap-4">
            <div className="relative w-28 h-24 md:w-36 md:h-32">
              <Image 
                src="/tecnology.png" 
                alt="React Next.js Stack" 
                fill 
                className="object-contain"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
              REACT /<br />NEXT.JS
            </span>
          </div>

          <div className="flex flex-col items-center text-center gap-4">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image 
                src="/Skills.png" 
                alt="Creative Coding Lightbulb" 
                fill 
                className="object-contain"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold uppercase leading-tight">
              Creative<br />Coding
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
