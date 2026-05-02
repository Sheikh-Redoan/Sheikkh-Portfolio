"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      }
    });

    tl.fromTo(
      ".about-text-anim",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power3.out" }
    )
    .fromTo(
      ".about-feature-block",
      { scale: 0.8, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)" },
      "-=0.2"
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full bg-white text-black py-16 px-4 md:px-12 border-b-[5px] border-black" 
      style={{ fontFamily: 'var(--font-comic-neue)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12 border-[5px] border-black p-8 md:p-16 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white relative">
        
        <div className="flex flex-col gap-2">
          <h2 className="about-text-anim text-4xl md:text-6xl font-black uppercase tracking-tight">
            Hi, I'm
          </h2>
          <h1 className="about-text-anim text-5xl md:text-8xl font-black uppercase tracking-tighter">
            Sheikh Redoan
          </h1>
          
          <h2 className="about-text-anim text-4xl md:text-7xl font-black uppercase mt-8 tracking-tight">
            Front-End
            <br />
            Developer
          </h2>
          
          <p className="about-text-anim text-xl md:text-3xl font-bold uppercase mt-6">
            Based in
            <br />
            Dhaka, Bangladesh
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 pt-12 border-t-[4px] border-black border-dashed">
          
          <div className="about-feature-block flex flex-col items-center text-center gap-4">
            <div className="w-20 h-20 border-[4px] border-black rounded-lg flex items-center justify-center font-black text-4xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              1
            </div>
            <p className="text-lg md:text-xl font-bold uppercase">1+ Years<br/>Experience</p>
          </div>

          <div className="about-feature-block flex flex-col items-center text-center gap-4">
            <div className="w-20 h-20 border-[4px] border-black rounded-full flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              {'</>'}
            </div>
            <p className="text-lg md:text-xl font-bold uppercase">React /<br/>Next.js</p>
          </div>

          <div className="about-feature-block flex flex-col items-center text-center gap-4">
            <div className="w-20 h-20 border-[4px] border-black rounded-full flex items-center justify-center font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              💡
            </div>
            <p className="text-lg md:text-xl font-bold uppercase">Creative<br/>Coding</p>
          </div>

        </div>
      </div>
    </section>
  );
}
