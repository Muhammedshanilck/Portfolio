"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import styles from "./CustomCursor.module.css";

const CustomCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const scaleRef = useRef(1);

  // Adjusted LERP SPEED for that classic "follow" lag feel
  const LERP_SPEED = 0.10;

  const onMouseMove = useCallback((e: MouseEvent) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  // Hide on window exit exactly like your document.mouseleave
  const onMouseLeaveWindow = useCallback(() => {
    setIsVisible(false);
  }, []);

  const handleHover = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    // Your exact interactive selector query
    const isInteractive = target.closest("a, button, .logo-item, .ticker-item, .magnetic");
    setIsHovered(!!isInteractive);
    
    // Smoothly animate the target scale value
    gsap.to(scaleRef, {
      current: isInteractive ? 2 : 1,
      duration: 0.3,
      ease: "power2.out"
    });
  }, []);

  useEffect(() => {
    // Only on non-touch devices (matching your pointer: fine check)
    if (!window.matchMedia("(pointer: fine)").matches) {
       return;
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeaveWindow);
    window.addEventListener("mouseover", handleHover);

    // Global Magnetic Effect (matching your 0.2 factor)
    const handleMagnetic = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button") as HTMLElement;
      if (target) {
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const x = (e.clientX - centerX) * 0.2;
        const y = (e.clientY - centerY) * 0.2;

        gsap.to(target, {
          x: x,
          y: y,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    };

    const resetMagnetic = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button") as HTMLElement;
      if (target) {
        gsap.to(target, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)"
        });
      }
    };

    window.addEventListener("mousemove", handleMagnetic);
    window.addEventListener("mouseout", resetMagnetic);

    // 🔥 GSAP TICKER: MORE STABLE ON SCROLL
    const updateCursor = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * LERP_SPEED;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * LERP_SPEED;

      if (ringRef.current) {
        // Apply BOTH position and current scale from the GSAP-animated ref
        gsap.set(ringRef.current, {
          x: ringPos.current.x,
          y: ringPos.current.y,
          scale: scaleRef.current,
          xPercent: -50,
          yPercent: -50,
          force3D: true 
        });
      }
    };

    gsap.ticker.add(updateCursor);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeaveWindow);
      window.removeEventListener("mouseover", handleHover);
      window.removeEventListener("mousemove", handleMagnetic);
      window.removeEventListener("mouseout", resetMagnetic);
      gsap.ticker.remove(updateCursor);
    };
  }, [onMouseMove, onMouseLeaveWindow, handleHover]);

  return (
    <div 
      ref={ringRef} 
      className={`${styles.cursorRing} ${isVisible ? styles.visible : ""} ${isHovered ? styles.active : ""}`}
      style={{ 
        position: "fixed", 
        top: 0, 
        left: 0, 
        pointerEvents: "none", 
        zIndex: 99999,
        willChange: "transform" 
      }}
    />
  );
};

export default CustomCursor;
