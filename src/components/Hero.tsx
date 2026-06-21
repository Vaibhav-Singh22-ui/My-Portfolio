"use client";

import Image from "next/image";
import CanvasTrail from "./CanvasTrail";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-grid border-b border-border-gray/50 bg-[#FFE862]">
      
      {/* Interactive mouse trail overlay */}
      <CanvasTrail />

      {/* Decorative vertical lines on mobile */}
      <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-border-gray/30 z-0 pointer-events-none" />
      <div className="md:hidden absolute right-4 top-0 bottom-0 w-px bg-border-gray/30 z-0 pointer-events-none" />

      {/* Floating Status Badge (Top-left area) */}
      <div className="absolute top-28 left-6 md:left-12 z-20 hidden sm:flex items-center gap-2 px-4 py-1.5 bg-background border border-border-gray/70 rounded-full shadow-sm hover:-rotate-1 transition-transform cursor-default">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-foreground/80 font-display">
          B.Tech @ Geeta University • CGPA: 8.0
        </span>
      </div>

      {/* Awwwards style Floating Badge (Right side) */}
      <div className="absolute top-28 right-6 md:right-12 z-20 hidden md:block">
        <a 
          href="/hire" 
          className="group relative w-24 h-24 rounded-full border border-foreground/30 flex items-center justify-center bg-background/50 backdrop-blur-xs hover:border-foreground transition-colors duration-300"
        >
          <div className="absolute inset-0.5 rounded-full border border-dashed border-foreground/15 group-hover:rotate-45 transition-transform duration-700" />
          <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_20s_linear_infinite] pointer-events-none">
            <path id="textPath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
            <text className="font-display text-[9.5px] font-semibold fill-foreground tracking-[2.5px] uppercase">
              <textPath href="#textPath">
                • open for work • hire me today • open for work • hire me today
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-display text-[10px] font-bold group-hover:scale-110 transition-transform">
            HIRE ME
          </div>
        </a>
      </div>

      {/* Center Layout Container */}
      <div className="flex-1 flex flex-col justify-center items-center z-10 w-full relative min-h-[55vh] md:min-h-[65vh]">
        
        {/* White Paintbrush Scribble backdrop (z-0) */}
        <svg
          viewBox="0 0 600 250"
          className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[70%] md:w-[50%] h-auto text-white pointer-events-none select-none z-0 opacity-95"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Horizontal artistic scribble loops */}
          <path d="M 50,130 C 180,40 220,210 320,130 C 420,50 460,210 550,110 M 80,150 C 220,190 380,80 500,140" />
        </svg>

        {/* Foreground Portrait Cutout (z-10) */}
        <div className="relative w-[75vw] sm:w-[45vw] md:w-[28vw] h-[48vh] md:h-[52vh] z-10 flex items-end justify-center mt-12 select-none pointer-events-none">
          <Image 
            src="/original.jpg" 
            alt="Vaibhav Pratap Singh" 
            fill
            priority
            className="object-contain object-bottom transition-all duration-700 transform hover:scale-[1.03]"
          
          />
        </div>

        {/* Responsive Pill Badges for Mobile (Laid out in a clean row below the image, hidden on desktop) */}
        <div className="flex sm:hidden flex-wrap justify-center gap-2 mt-6 px-4 z-20 w-full select-none">
          <div className="bg-[#242424] text-white px-4 py-1.5 rounded-full font-display text-[9px] font-bold uppercase tracking-wider shadow-md border border-white/10">
            Software Developer
          </div>
          <div className="bg-[#242424] text-white px-4 py-1.5 rounded-full font-display text-[9px] font-bold uppercase tracking-wider shadow-md border border-white/10">
            Data Analyst
          </div>
          <div className="bg-[#242424] text-white px-4 py-1.5 rounded-full font-display text-[9px] font-bold uppercase tracking-wider shadow-md border border-white/10">
            Problem Solver
          </div>
        </div>

        {/* Floating Pill Badges (z-20 - Desktop/Tablet only) */}
        {/* Left Pill */}
        <div className="hidden sm:block absolute left-[5%] md:left-[12%] top-[38%] z-20 bg-[#242424] text-white px-5 py-2 rounded-full font-display text-[9px] md:text-xs font-bold uppercase tracking-wider shadow-lg border border-white/10 hover:scale-105 transition-transform select-none pointer-events-auto">
          Software Developer
        </div>

        {/* Right Pill */}
        <div className="hidden sm:block absolute right-[5%] md:right-[12%] top-[42%] z-20 bg-[#242424] text-white px-5 py-2 rounded-full font-display text-[9px] md:text-xs font-bold uppercase tracking-wider shadow-lg border border-white/10 hover:scale-105 transition-transform select-none pointer-events-auto">
          Data Analyst
        </div>

        {/* Center Overlay Pill */}
        <div className="hidden sm:block absolute bottom-[22%] left-1/2 -translate-x-1/2 z-30 bg-[#242424] text-white px-5 py-2.5 rounded-full font-display text-[10px] md:text-xs font-bold uppercase tracking-wider shadow-xl border border-white/10 hover:scale-105 transition-transform select-none pointer-events-auto">
          Problem Solver
        </div>

        {/* Yellow Menu / Navigation Pill */}
        <a 
          href="#about"
          className="relative sm:absolute sm:bottom-[4%] sm:left-1/2 sm:-translate-x-1/2 z-30 mt-8 sm:mt-0 mb-4 sm:mb-0 bg-[#FFE862] text-[#242424] border border-[#242424] px-6 py-2.5 rounded-full font-display text-[10px] md:text-xs font-black uppercase tracking-widest shadow-md hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer select-none pointer-events-auto flex items-center gap-1.5 clickable animate-[bounce_2s_infinite]"
        >
          Explore Work ↓
        </a>

      </div>

      {/* Hero Footer row */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-gray/50 pt-6 z-15 font-display text-[10px] md:text-xs text-foreground/70 uppercase px-2">
        <div className="flex items-center gap-2">
          <span>DEVELOPER & ANALYST</span>
          <span className="w-1.5 h-1.5 bg-foreground/30 rounded-full" />
          <span>GEETA UNIVERSITY</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-foreground transition-colors duration-300 font-bold clickable">SCROLL DOWN ↓</a>
        </div>
      </div>

    </section>
  );
}
