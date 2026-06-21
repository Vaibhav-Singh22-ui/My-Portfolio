"use client";

import Image from "next/image";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden bg-[#FFE862] text-foreground bg-grid border-t border-border-gray/50 -mx-4 md:-mx-[5%] px-6 md:px-[5%]"
    >
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Giant background outline watermark text (z-0) */}
        <div className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center select-none z-0 pointer-events-none w-full">
          <h2 className="font-display text-[11vw] md:text-[9vw] font-extrabold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_rgba(36,36,36,0.15)] uppercase">
            VAIBHAV PRATAP
          </h2>
          <h2 className="font-serif italic text-[12vw] md:text-[9.5vw] font-normal leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1.5px_rgba(36,36,36,0.15)] mt-1 uppercase">
            SINGH
          </h2>
        </div>

        {/* Centered full-body sticker image (z-10) */}
        <div className="relative w-full h-[40vh] md:h-[48vh] z-10 flex items-center justify-center pointer-events-none mb-12">
          <div className="relative w-[60vw] sm:w-[35vw] md:w-[22vw] h-full">
            <Image
              src="/steaker.jpg"
              alt="Vaibhav Pratap Singh sticker"
              fill
              priority
              className="object-contain object-center transition-all duration-700 transform hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-border-gray/50 my-10 relative z-20" style={{display:"flex",justifyContent:"space-evenly"}}/>

        {/* Layout Row: Build Something vs Socials */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end relative z-20">

          {/* Left Column Callout */}
          <div className="md:col-span-8 space-y-3">
            <span className="font-sans text-[10px] md:text-xs font-semibold tracking-wider text-foreground/50 uppercase">
              Let&apos;s build something
            </span>
            <h5 className="font-display text-4xl  font-black uppercase leading-[0.9] tracking-tighter text-[#242424]">
              MEANINGFUL<br />
              AND MEMORABLE
            </h5>
          </div>

          {/* Right Column Links */}
          <div className="md:col-span-4 flex flex-col md:items-end justify-between h-full py-2">
            <div className="space-y-3 md:text-right w-full">
              <span className="font-sans text-[10px] md:text-xs font-semibold tracking-wider text-foreground/50 block uppercase">
                Reach out
              </span>
              <div className="flex flex-wrap md:justify-end items-center gap-4 mt-2">
                <a 
                  href="https://github.com/vaibhavsingh9862-maker" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-11 h-11 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors duration-300 clickable"
                  title="GitHub"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/vaibhav_thakur49" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-11 h-11 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors duration-300 clickable"
                  title="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a 
                  href="mailto:vaibhavsingh9862@gmail.com" 
                  className="w-11 h-11 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors duration-300 clickable"
                  title="Mail"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
                <a 
                  href="/contact" 
                  className="w-11 h-11 rounded-full border border-foreground/30 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors duration-300 clickable"
                  title="Contact Form"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>



      </div>
    </footer>
  );
}
