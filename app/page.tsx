"use client";

import { useRef } from "react";
import Hero from "@/components/sections/Hero";
import TransitionLines from "@/components/sections/TransitionLines";
import About from "@/components/sections/About";

export default function Home() {
  const container = useRef<HTMLDivElement>(null);


  return (
    <div ref={container} className="bg-white h-full overflow-x-hidden">
        <Hero />
        <About />
    </div>
  );
}
