"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ParticleField.module.css";

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number;
  phase: number;
  color: string;
}

const COLORS = [
  "rgba(91, 140, 255, ",
  "rgba(127, 214, 255, ",
  "rgba(167, 139, 250, ",
  "rgba(240, 244, 255, ",
];

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.body.scrollHeight;
      initParticles();
    };

    const initParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      particles = Array.from({ length: Math.min(count, 300) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.2,
        opacity: Math.random(),
        speed: Math.random() * 0.008 + 0.002,
        phase: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      particles.forEach((p) => {
        const twinkle = 0.15 + 0.85 * ((Math.sin(time * p.speed * 100 + p.phase) + 1) / 2);
        const alpha = p.opacity * twinkle;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alpha.toFixed(3)})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    // Debounced resize observer for page height changes
    let resizeTimer: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    };

    window.addEventListener("resize", debouncedResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", debouncedResize);
    };
  }, []);

  if (!mounted) return null;
  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" suppressHydrationWarning />;
}
