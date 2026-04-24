"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#hero" },
  { label: "Experience", href: "#about" },
  { label: "Certifications", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delay slightly so entrance animation is visible
    const t = setTimeout(() => setMounted(true), 80);

    const onScroll = () =>
      setScrolled(window.scrollY > 60); // Sudden jump as soon as user starts scrolling

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const goto = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {mounted && (
        <motion.div
          /* Wrapper owns positioning — Syncing Framer Motion with CSS centering */
          className={`${styles.navWrapper} ${scrolled ? styles.scrolled : ""}`}
          initial={{ opacity: 0, y: -16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {/* The visual nav bar */}
          <nav className={styles.navbar}>
            {/* Logo */}
            <a
              href="#"
              className={styles.logo}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              SHANIL<span className={styles.dot}>.</span>
            </a>

            {/* Desktop links */}
            <ul className={styles.links}>
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <button className={styles.link} onClick={() => goto(l.href)}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Hamburger */}
            <button
              className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
            >
              <span />
              <span />
              <span />
            </button>
          </nav>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className={styles.dropdown}
                initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
                transition={{ duration: 0.18 }}
                style={{ originY: 0 }}
              >
                <ul>
                  {NAV_LINKS.map((l) => (
                    <li key={l.label}>
                      <button
                        className={styles.dropLink}
                        onClick={() => goto(l.href)}
                      >
                        {l.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
