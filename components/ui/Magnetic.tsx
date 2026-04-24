"use client";

import React, { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

interface MagneticProps {
  children: React.ReactElement;
  strength?: number;
  radius?: number;
}

/**
 * A wrapper component that adds a magnetic / anti-gravity pull effect to its child.
 */
const Magnetic = ({ children, strength = 0.35, radius = 100 }: MagneticProps) => {
  const magneticRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;
    const item = magneticRef.current;
    if (!item) return;

    const { left, top, width, height } = item.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < radius) {
      // Calculate pull strength
      const x = distanceX * strength;
      const y = distanceY * strength;

      gsap.to(item, {
        x: x,
        y: y,
        duration: 0.4,
        ease: "power2.out"
      });
    } else {
      // Return to original position
      gsap.to(item, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)"
      });
    }
  }, [radius, strength]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div ref={magneticRef} style={{ display: "inline-block" }}>
      {children}
    </div>
  );
};

export default Magnetic;
