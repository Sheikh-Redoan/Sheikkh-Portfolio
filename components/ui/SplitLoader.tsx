"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Loader.css";

interface SplitLoaderProps {
  onComplete?: () => void;
}

export default function SplitLoader({ onComplete }: SplitLoaderProps) {
  const [isFinished, setIsFinished] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const timer = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsFinished(true);
          onComplete?.();
        },
      });

      tl.to(bookRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "back.in(1.5)",
      })
      .to(leftPanelRef.current, {
        xPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
      }, "split")
      .to(rightPanelRef.current, {
        xPercent: 100,
        duration: 1.2,
        ease: "power4.inOut",
      }, "split");

    }, 2500);

    return () => clearTimeout(timer);
  }, { scope: containerRef });

  if (isFinished) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] flex pointer-events-none"
    >
      <div 
        ref={leftPanelRef} 
        className="w-1/2 h-full bg-zinc-950 pointer-events-auto"
      />
      
      <div 
        ref={rightPanelRef} 
        className="w-1/2 h-full bg-zinc-950 pointer-events-auto"
      />

      <div 
        ref={bookRef} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
      >
        <div className="book">
          <div className="book__pg-shadow"></div>
          <div className="book__pg"></div>
          <div className="book__pg book__pg--2"></div>
          <div className="book__pg book__pg--3"></div>
          <div className="book__pg book__pg--4"></div>
          <div className="book__pg book__pg--5"></div>
        </div>
      </div>
    </div>
  );
}
