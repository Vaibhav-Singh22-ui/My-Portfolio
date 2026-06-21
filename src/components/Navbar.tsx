"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-background/70 backdrop-blur-md border-b border-border-gray/30 px-6 md:px-[5%] select-none">
      <div className="max-w-7xl mx-auto h-16 sm:h-20 flex items-center justify-between">
        
        {/* Brand/Logo */}
        <Link href="/" className="flex items-center gap-3 group clickable" onClick={() => setIsOpen(false)}>
          <div className="relative w-10 h-10 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-border-gray/50 bg-background transition-transform duration-300 group-hover:rotate-12 shadow-sm">
            <Image 
              src="/logo.png" 
              alt="VS Logo" 
              fill
              className="object-contain scale-110"
            />
          </div>
          <span className="font-sans text-sm sm:text-base md:text-[17px] font-extrabold tracking-widest uppercase text-foreground/90 group-hover:text-foreground transition-colors">
            VAIBHAV SINGH
          </span>
        </Link>

        {/* Links & CTA (Desktop & Mobile trigger) */}
        <nav className="flex items-center gap-4 sm:gap-8">
          {/* Desktop Links */}
          <div className="hidden sm:flex items-center gap-6">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`font-sans text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 relative py-1 clickable ${
                    isActive ? "text-foreground font-black" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-accent-yellow" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hire Me CTA Button (Desktop) */}
          <Link 
            href="/hire" 
            className="hidden sm:inline-block px-4 py-2 border border-foreground bg-foreground text-background font-sans text-[10px] font-black uppercase rounded-lg shadow-sm hover:bg-foreground/80 hover:text-background transition-all duration-300 transform hover:scale-[1.02] clickable"
          >
            Hire Me
          </Link>

          {/* Hamburger Icon for Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden p-2 text-foreground/85 hover:text-foreground transition-colors focus:outline-none clickable rounded-lg border border-border-gray/25 bg-background/50 hover:bg-background/80"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5 animate-spin-once" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Dropdown (Animated Drawer) */}
      <div 
        className={`sm:hidden fixed inset-x-0 top-16 bg-background/95 backdrop-blur-xl border-b border-border-gray/30 transition-all duration-300 ease-in-out origin-top ${
          isOpen 
            ? "opacity-100 translate-y-0 pointer-events-auto" 
            : "opacity-0 -translate-y-4 pointer-events-none"
        } shadow-lg z-30 px-6 py-8 flex flex-col gap-6`}
      >
        <div className="flex flex-col gap-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-sans text-xs font-bold uppercase tracking-wider py-3 transition-colors border-b border-border-gray/10 clickable ${
                  isActive ? "text-foreground font-black" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <Link
          href="/hire"
          onClick={() => setIsOpen(false)}
          className="w-full text-center px-4 py-3 border border-foreground bg-foreground text-background font-sans text-[11px] font-black uppercase rounded-lg shadow-sm hover:bg-foreground/80 transition-all clickable"
        >
          Hire Me
        </Link>
      </div>
    </header>
  );
}

