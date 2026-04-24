"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CursorGlow = () => {
  const [isHovering, setIsHovering] = useState(false);
  
  // useMotionValue bypasses React's render lifecycle for maximum 120fps smoothness
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // The Apple-level laggy physics
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // If the mouse hits a clickable element, trigger the magnetic focus state
      if (target.closest("a, button, [role='button'], input, textarea, select, .magnetic")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        pointerEvents: "none",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 50, // Massive z-index to overlay across all sections
        height: "300px",
        width: "300px",
        borderRadius: "50%",
        mixBlendMode: "screen", // Illuminates underlying text
        x: springX,
        y: springY,
        // Boosted lighting (0.25 and 0.15) for much more visibility
        background:
          "radial-gradient(circle, rgba(0,212,255,0.25), rgba(123,97,255,0.15), transparent 70%)",
      }}
      animate={{
        // Focuses and intensifies when hovering a button (magnetic effect)
        scale: isHovering ? [0.6, 0.7, 0.6] : [1, 1.2, 1],
        opacity: isHovering ? [0.8, 1, 0.8] : [0.5, 0.8, 0.5],
        filter: isHovering ? "blur(30px)" : "blur(50px)",
      }}
      transition={{
        duration: isHovering ? 1.5 : 3, // Pulses faster when interacting
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export default CursorGlow;
