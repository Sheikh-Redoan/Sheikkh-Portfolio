"use client";

import { useRef } from "react";
import Hero from "@/components/sections/Hero";

export default function Home() {
  const container = useRef<HTMLDivElement>(null);


  return (
    <div ref={container} className="bg-white h-full">
        <Hero />
    </div>
  );
}
