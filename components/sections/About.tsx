"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FlipBook from "@/components/ui/FlipBook";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftBgRef = useRef<HTMLDivElement>(null);
  const rightBgRef = useRef<HTMLDivElement>(null);
  const bookContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        leftBgRef.current,
        { xPercent: -100 },
        { xPercent: 0, duration: 1, ease: "power2.out" },
        0,
      )
        .fromTo(
          rightBgRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 1, ease: "power2.out" },
          0,
        )
        .fromTo(
          bookContainerRef.current,
          { xPercent: -150, opacity: 0, scale: 0.8 },
          {
            xPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .to({}, { duration: 1.5 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{ fontFamily: "var(--font-comic-neue)" }}
    >
      <div
        ref={leftBgRef}
        className="absolute bottom-0 left-0 w-full h-[300px] z-10"
        style={{
          background: "url('/Aboutbottom.png') no-repeat top right/cover",
          backgroundColor: "#1a1a1a",
        }}
      />

      <div
        ref={rightBgRef}
        className="absolute top-0 right-0 w-full h-[695px] z-10"
        style={{
          background: "url('/Abouttop.png') no-repeat bottom left/cover",
          backgroundColor: "#1a1a1a",
        }}
      />

      {/* Replaced Canvas with CSS FlipBook */}
      <div
        ref={bookContainerRef}
        className="relative z-30 w-full max-w-[800px] h-[500px]"
      >
        <FlipBook />
      </div>
    </section>
  );
}
