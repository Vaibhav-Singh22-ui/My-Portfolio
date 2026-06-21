"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [hoverType, setHoverType] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Detect mobile/touch device
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 || 
        navigator.maxTouchPoints > 0
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);

    // Add pointer events for hover states
    const addHoverListeners = () => {
      const links = document.querySelectorAll("a, button, [role='button'], .clickable");
      const projectCards = document.querySelectorAll(".project-card");
      const copyButtons = document.querySelectorAll(".copy-button");

      links.forEach((link) => {
        link.addEventListener("mouseenter", () => setHoverType("link"));
        link.addEventListener("mouseleave", () => setHoverType(null));
      });

      projectCards.forEach((card) => {
        card.addEventListener("mouseenter", () => setHoverType("project"));
        card.addEventListener("mouseleave", () => setHoverType(null));
      });

      copyButtons.forEach((btn) => {
        btn.addEventListener("mouseenter", () => setHoverType("copy"));
        btn.addEventListener("mouseleave", () => setHoverType(null));
      });
    };

    // Initial listeners
    addHoverListeners();

    // Re-bind when DOM changes
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
    };
  }, [isMobile]);

  // Handle smooth trailing physics
  useEffect(() => {
    if (isMobile) return;

    let animFrameId: number;
    
    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        // Adjust trailing speed (0.15 is smooth)
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animFrameId = requestAnimationFrame(updateTrail);
    };

    animFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animFrameId);
  }, [position, isMobile]);

  if (isMobile) return null;

  const getCursorContent = () => {
    if (hoverType === "project") return "VIEW";
    if (hoverType === "copy") return "COPY";
    return "";
  };

  const isExpanded = hoverType !== null;

  return (
    <>
      {/* Target Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-foreground rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isExpanded ? "scale(0)" : "scale(1)"}`,
        }}
      />
      {/* Trailing Outer Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-display text-[9px] font-bold text-background transition-all duration-300 ${
          isExpanded 
            ? "w-14 h-14 bg-foreground/95 scale-100" 
            : "w-8 h-8 bg-transparent border border-foreground/35 scale-100"
        }`}
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
        }}
      >
        {getCursorContent()}
      </div>
    </>
  );
}
