"use client";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils"; // Using your existing utility

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Hardcoded nav links from your original file
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Fixed Hamburger Button */}
      <header className="fixed top-6 right-8 z-[100]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex h-14 w-14 flex-col items-center justify-center gap-[6px] bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          aria-label="Toggle Menu"
        >
          {/* Hamburger Lines */}
          <span 
            className={cn(
              "block h-[3px] w-8 bg-black transition-all duration-300 ease-out",
              isOpen ? "translate-y-[9px] rotate-45" : ""
            )} 
          />
          <span 
            className={cn(
              "block h-[3px] w-8 bg-black transition-all duration-300 ease-out",
              isOpen ? "opacity-0" : "opacity-100"
            )} 
          />
          <span 
            className={cn(
              "block h-[3px] w-8 bg-black transition-all duration-300 ease-out",
              isOpen ? "-translate-y-[9px] -rotate-45" : ""
            )} 
          />
        </button>
      </header>

      {/* Full-Screen Overlay Menu */}
      <div 
        className={cn(
          "fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Comic Book Border Inner Wrapper */}
        <div className="absolute inset-4 border-[4px] border-black pointer-events-none"></div>
        
        <nav className="flex flex-col items-center gap-8 text-black">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-5xl font-black uppercase tracking-tighter hover:text-cyan-500 transition-colors relative group"
            >
              {link.name}
              {/* Hover underline effect matching the comic style */}
              <span className="absolute -bottom-2 left-0 w-0 h-2 bg-cyan-500 transition-all duration-300 group-hover:w-full border-black group-hover:border-2"></span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}