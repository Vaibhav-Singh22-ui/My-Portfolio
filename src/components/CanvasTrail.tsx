"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

export default function CanvasTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      pointsRef.current.push({
        x,
        y,
        age: 0,
        maxAge: 45, // Number of frames the point survives
      });
    };

    const container = canvas.parentElement;
    container?.addEventListener("mousemove", handleMouseMove);

    let animFrameId: number;

    const drawTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const points = pointsRef.current;
      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {
          const xc = (points[i].x + points[i - 1].x) / 2;
          const yc = (points[i].y + points[i - 1].y) / 2;
          ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
        }

        ctx.strokeStyle = "rgba(36, 36, 36, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();

        // Sketch-like secondary sketchy trail with offsets
        ctx.beginPath();
        ctx.moveTo(points[0].x + 2, points[0].y - 2);

        for (let i = 1; i < points.length; i++) {
          const xc = ((points[i].x + points[i - 1].x) / 2) + 2;
          const yc = ((points[i].y + points[i - 1].y) / 2) - 2;
          ctx.quadraticCurveTo(points[i - 1].x + 2, points[i - 1].y - 2, xc, yc);
        }

        ctx.strokeStyle = "rgba(36, 36, 36, 0.15)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Age points and filter out dead ones
      pointsRef.current = points
        .map((p) => ({ ...p, age: p.age + 1 }))
        .filter((p) => p.age < p.maxAge);

      animFrameId = requestAnimationFrame(drawTrail);
    };

    animFrameId = requestAnimationFrame(drawTrail);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      container?.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
