"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, Variants } from "framer-motion";
import dynamic from "next/dynamic";
import styles from "./Hero.module.css";
import Typewriter from "@/components/ui/Typewriter";
import ScrambleText from "@/components/ui/ScrambleText";

const MobileSplineHero = dynamic(() => import("./MobileSplineHero"), {
  ssr: false,
  loading: () => null
});

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────── */
/*  SHARED CONFIG                      */
/* ─────────────────────────────────── */
const TOTAL_FRAMES = 240;
const SCROLL_MULTIPLIER = 4; // Shorter scroll to see sections faster

const getFramePath = (i: number) =>
  `/frames/ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;

interface TextOverlay {
  startFrame: number;
  endFrame: number;
  lines: { text: string; className: string }[];
}

const TEXT_OVERLAYS: TextOverlay[] = [
  {
    startFrame: 65,
    endFrame: 130,
    lines: [
      { text: "Engineering quality.", className: styles.overlayMid },
      { text: "Every pixel. Every line.", className: styles.overlayMidSub },
    ],
  },
  {
    startFrame: 165,
    endFrame: 230,
    lines: [
      { text: "From idea to deployment —", className: styles.overlayEnd },
      { text: "Built to impress.", className: styles.overlayEndAccent },
    ],
  },
];

interface HeroProps {
  onLoaded?: () => void;
}

/* ══════════════════════════════════════════════════════════════
   MOBILE HERO  — static image + Framer Motion entrance
   No canvas · No GSAP · No 240-image preload
   ══════════════════════════════════════════════════════════════ */
function MobileHero({ onLoaded }: HeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => onLoaded?.(), 200);
    return () => clearTimeout(t);
  }, [onLoaded]);

  if (!mounted) return null;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className={styles.mobileHero} id="hero">
      <div className={styles.mobileBg} />
      <div className={styles.mobileFocusOverlay} />

      {/* Premium Spline Experience (Mobile Exclusive) */}
      <MobileSplineHero />

      {/* Floating Stardust Particles */}
      <div className={styles.mobileParticlesContainer}>
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.mobileStardust}
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: 0
            }}
            animate={{
              y: ["-10%", "110%"],
              opacity: [0, 0.4, 0],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 10 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Smooth blend into next section */}
      <div className={styles.bottomFade} />

      <motion.div
        className={styles.mobileContent}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.p className={styles.mobileGreeting} variants={itemVariants}>
          Hello, I&apos;m
        </motion.p>

        <motion.h1 className={styles.mobileName} variants={itemVariants}>
          <ScrambleText text="MUHAMMED" delay={0.5} />
          <br />
          <span className={styles.mobileNameAccent}>
            <ScrambleText text="SHANIL CK" delay={1.2} />
          </span>
        </motion.h1>

        <motion.p className={styles.mobileTagline} variants={itemVariants}>
          I build modern web apps, mobile apps,<br />and AI-powered experiences.
        </motion.p>

        <motion.div className={styles.mobileTypewriter} variants={itemVariants}>
          <Typewriter />
        </motion.div>

        <motion.div className={styles.mobileCtas} variants={itemVariants}>
          <a
            href="#about"
            className={styles.mobileCtaPrimary}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className={styles.mobileCtaSecondary}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.mobileScrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <span>Scroll to explore</span>
        <div className={styles.scrollBounceIcon}>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
            <path d="M1 1L8 8L15 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   DESKTOP HERO — full canvas + GSAP frame animation
   ══════════════════════════════════════════════════════════════ */
function DesktopHero({ onLoaded }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameIndex = useRef(1);
  const images = useRef<HTMLImageElement[]>([]);
  const startTime = useRef(Date.now());
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState(-1);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const drawFrRef = useRef<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (loaded && onLoaded) {
      const t = setTimeout(() => onLoaded(), 400);
      return () => clearTimeout(t);
    }
  }, [loaded, onLoaded]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const img = images.current[index];
    if (!img || !img.complete) return;
    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth || 1456, ih = img.naturalHeight || 816;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale, sh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
  }, []);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const total = TOTAL_FRAMES;
    const imgs: HTMLImageElement[] = new Array(total + 1);

    for (let i = 1; i <= total; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      const onReady = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / total) * 100));
        if (i === 1) drawFrame(1);
      };
      img.onload = onReady;
      img.onerror = onReady;
      imgs[i] = img;
    }
    images.current = imgs;
    return () => imgs.forEach((img) => { if (img) img.src = ""; });
  }, [drawFrame]);

  // Min load time gate
  useEffect(() => {
    if (loadProgress === 100 && !loaded) {
      const elapsed = Date.now() - startTime.current;
      const hold = Math.max(600, Math.max(0, 2500 - elapsed));
      const t = setTimeout(() => setLoaded(true), hold);
      return () => clearTimeout(t);
    }
  }, [loadProgress, loaded]);

  // Canvas resize — always reset to frame 1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      drawFrame(frameIndex.current);
    };
    frameIndex.current = 1;
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  // GSAP ScrollTrigger
  useEffect(() => {
    if (!loaded) return;

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    frameIndex.current = 1;
    drawFrame(1);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${window.innerHeight * SCROLL_MULTIPLIER}`,
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress;
          const rawFrame = Math.round(progress * (TOTAL_FRAMES - 1)) + 1;
          const frame = Math.max(1, Math.min(rawFrame, TOTAL_FRAMES));

          if (frame !== frameIndex.current) {
            frameIndex.current = frame;
            if (drawFrRef.current) cancelAnimationFrame(drawFrRef.current);
            drawFrRef.current = requestAnimationFrame(() => drawFrame(frame));
          }

          // Text overlays
          let foundOverlay = -1;
          let alpha = 0;
          for (let i = 0; i < TEXT_OVERLAYS.length; i++) {
            const ov = TEXT_OVERLAYS[i];
            const fadeLen = 12;
            if (frame >= ov.startFrame && frame <= ov.endFrame) {
              foundOverlay = i;
              const fi = ov.startFrame + fadeLen;
              const fo = ov.endFrame - fadeLen;
              if (frame < fi) alpha = (frame - ov.startFrame) / fadeLen;
              else if (frame > fo) alpha = (ov.endFrame - frame) / fadeLen;
              else alpha = 1;
              alpha = Math.max(0, Math.min(1, alpha));
              break;
            }
          }

          setIsScrolled(progress > 0.01);
          setActiveOverlay(foundOverlay);
          setOverlayOpacity(alpha);
        },
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [loaded, drawFrame]);

  return (
    <div ref={containerRef} className={styles.heroContainer} id="hero">
      <div className={styles.stickyWrapper}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-label="Animated hero — Muhammed Shanil CK portfolio"
        />
        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.bottomFade} aria-hidden="true" />

        {/* Text Overlays */}
        {loaded &&
          TEXT_OVERLAYS.map((overlay, i) => (
            <div
              key={i}
              className={styles.textOverlay}
              style={{ opacity: activeOverlay === i ? overlayOpacity : 0, pointerEvents: "none" }}
              aria-hidden={activeOverlay !== i}
            >
              {overlay.lines.map((line, j) => (
                <p key={j} className={line.className}>
                  {line.text}
                </p>
              ))}
            </div>
          ))}

        {/* Holographic Terminal Overlay (Minimal Pulse System) */}
        {loaded && (
          <motion.div
            className={styles.terminalOverlay}
            aria-hidden="true"
            animate={{ opacity: isScrolled ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.glitchSpark} />
            <div className={styles.scanlines} />
            <div className={styles.screenPulse} />
          </motion.div>
        )}

        {/* Typewriter */}
        {loaded && (
          <motion.div
            className={styles.heroTypewriterOverlay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isScrolled ? 0 : 1, y: isScrolled ? -10 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typewriter />
          </motion.div>
        )}

        {/* Scroll indicator */}
        {loaded && (
          <motion.div
            className={styles.scrollIndicator}
            aria-label="Scroll to explore"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isScrolled ? 0 : 1, y: isScrolled ? 15 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className={styles.scrollWrapper}
              animate={{ y: [0, 10, 0], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className={styles.scrollText}>Scroll to explore</span>
              <div className={styles.scrollChevrons}>
                {[0, 1].map((i) => (
                  <svg key={i} width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true" className={styles.chevronSvg}>
                    <path d="M1 1L10 10L19 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Scroll spacer */}
      <div
        className={styles.scrollSpacer}
        style={{ height: `${SCROLL_MULTIPLIER * 100}vh` }}
        aria-hidden="true"
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   ROOT HERO — chooses mobile or desktop at runtime
   ══════════════════════════════════════════════════════════════ */
export default function Hero({ onLoaded }: HeroProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  // Avoid layout flash while detecting
  if (isMobile === null) return null;

  return isMobile ? (
    <MobileHero onLoaded={onLoaded} />
  ) : (
    <DesktopHero onLoaded={onLoaded} />
  );
}
