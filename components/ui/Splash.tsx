import React, { useEffect, useState } from "react";
import styles from "./Splash.module.css";
import { AnimatePresence, motion } from "framer-motion";

const Splash = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Standard intro duration. Guaranteed to remove the splash screen
    // so mobile users don't get stuck on slow networks.
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll while splash is active
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="splash"
          className={styles.splash}
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: "blur(20px)"
          }}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
          style={{ pointerEvents: 'all' }}
        >
          <h1 id="splash-text" className={styles.splashText}>
            {"SHANIL".split("").map((char, index) => (
              <span key={index} style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                {char}
              </span>
            ))}
            {/* The signature dot from the logo */}
            <span className={styles.splashDot} style={{ animationDelay: "0.7s" }}>.</span>
          </h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Splash;
