"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Play drawing loader animation for 2 seconds, then trigger fade out
    const fadeTimer = setTimeout(() => {
      setFade(true);
    }, 2000);

    // Hide loader completely after fade animation completes
    const hideTimer = setTimeout(() => {
      setShow(false);
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f7f1ed] bg-grid transition-opacity duration-500 ease-in-out ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center justify-center w-full max-w-md p-6">
        
        {/* The Animated Scribble SVG */}
        <svg
          viewBox="0 0 400 200"
          className="w-full max-w-[320px] h-auto text-[#e07a5f]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Handdrawn curve path drawing itself */}
          <path
            d="M 50,110 Q 150,40 220,110 T 350,90"
            className="animate-[drawPath_1.6s_ease-in-out_forwards]"
            style={{
              strokeDasharray: 400,
              strokeDashoffset: 400,
            }}
          />
        </svg>

        {/* Fading Pill button badge */}
        <div 
          className="mt-6 px-6 py-2.5 bg-[#e07a5f] text-white font-display text-sm font-bold uppercase rounded-full shadow-md animate-[fadeInUp_0.6s_ease-out_1.2s_forwards]"
          style={{ opacity: 0, transform: "translateY(15px)" }}
        >
          Hey there
        </div>

      </div>

      {/* Define inline keyframes in standard CSS style */}
      <style jsx global>{`
        @keyframes drawPath {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
