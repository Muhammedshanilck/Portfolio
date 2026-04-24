import React from "react";
import useTypewriter from "@/hooks/useTypewriter";
import styles from "./Typewriter.module.css";

const roles = [
  "Software Engineer",
  "Flutter Specialist",
  "Full-Stack Developer",
  "AI Systems Builder",
  "Product Creator"
];

const Typewriter = () => {
  const typedText = useTypewriter(roles);

  return (
    <div className={styles.typewriterContainer}>
      <span className={styles.gradientText}>
        {typedText}
      </span>
      <span className={styles.cursor} aria-hidden="true">
        |
      </span>
    </div>
  );
};

export default Typewriter;
