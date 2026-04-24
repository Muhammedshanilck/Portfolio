"use client";

import { motion } from "framer-motion";
import styles from "./InfiniteSkills.module.css";

export interface SkillItem {
  icon?: React.ReactNode;
  name: string;
}

interface InfiniteSkillsProps {
  items: SkillItem[];
  duration?: number;
  reverse?: boolean;
}

const InfiniteSkills = ({ items, duration = 30, reverse = false }: InfiniteSkillsProps) => {
  // We duplicate the items enough times so that shifting by exactly -50% produces a flawless loop.
  // 4 identical sets ensures there's no visible pop when the loop resets jumping back to 0.
  const seamlessItems = [...items, ...items, ...items, ...items];

  return (
    <div className={styles.marqueeContainer} aria-hidden="true">
      <motion.div
        className={styles.marqueeTrack}
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {seamlessItems.map((item, index) => (
          <div key={`${item.name}-${index}`} className={styles.skillPill}>
            {item.icon && <span className={styles.skillIcon}>{item.icon}</span>}
            <span className={styles.skillName}>{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default InfiniteSkills;
