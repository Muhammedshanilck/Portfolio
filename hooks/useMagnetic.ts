import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

/**
 * Custom hook to create a magnetic / anti-gravity effect on an element.
 * When the mouse comes close, the element slightly moves toward the cursor.
 */
export const useMagnetic = () => {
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

    // Magnetic radius - only move if cursor is within 100px
    const radius = 100;

    if (distance < radius) {
      // Calculate pull strength (closer = stronger)
      // Dividing by 3 to keep the movement subtle and classy
      const x = distanceX * 0.35;
      const y = distanceY * 0.35;

      gsap.to(item, {
        x: x,
        y: y,
        duration: 0.4,
        ease: "power2.out"
      });
    } else {
      // Return to original position when cursor is away
      gsap.to(item, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)"
      });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return magneticRef;
};

export default useMagnetic;
