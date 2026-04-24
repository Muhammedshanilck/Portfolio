"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import ParticleBackground from "@/components/background/ParticleBackground";
import CustomCursor from "@/components/ui/CustomCursor";
import Splash from "@/components/ui/Splash";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Main window/scroll initialization
  useEffect(() => {
    // 1. Force manual scroll restoration to prevent browser jumping
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 2. Initial hard reset to 0,0
    window.scrollTo(0, 0);

    // 3. Only initialize Lenis on desktop — on mobile/touch,
    //    Lenis intercepts touch events and breaks GSAP ScrollTrigger.
    const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouchDevice) return; // Let mobile use native scroll

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Reset lenis to top on mount
    lenis.scrollTo(0, { immediate: true });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Cinematic Splash Screen Intro */}
      <Splash />

      {/* Background particle star field — powered by custom HTML5 Canvas */}
      <ParticleBackground />

      {/* Alpha-level 120fps custom precision pointer */}
      <CustomCursor />

      {/* Main content */}
      <main>
        {/* Hero — 6-screen scroll canvas animation */}
        <Hero onLoaded={() => setIsLoaded(true)} />

        {/* About Section */}
        <About />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Glass Navbar — Only show when hero is loaded. Positioned at bottom for layering. */}
      {/* Glass Navbar — Shown immediately on launch */}
      <Navbar />
    </>
  );
}
