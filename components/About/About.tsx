"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFlutter, SiDart, SiIos, SiAndroid,
  SiPython, SiTensorflow, SiOpencv, SiNodedotjs, SiFirebase, SiGraphql, SiSupabase, SiPrisma,
  SiFigma, SiGithubactions, SiDocker, SiVercel, SiPostgresql, SiMongodb 
} from "react-icons/si";
import { FaGitAlt, FaHtml5 } from "react-icons/fa";
import InfiniteSkills from "@/components/ui/InfiniteSkills";
import styles from "./About.module.css";

/* ===== DATA ===== */
const STATS = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Projects Built" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 1, suffix: "", label: "CS Degree (VTU)" },
];

const ROW_1 = [
  { name: "React / Next.js", icon: <SiReact /> }, { name: "TypeScript", icon: <SiTypescript /> }, 
  { name: "Tailwind CSS", icon: <SiTailwindcss /> }, { name: "HTML5 / CSS3", icon: <FaHtml5 /> },
  { name: "Flutter JS", icon: <SiFlutter /> }, { name: "Dart Lang", icon: <SiDart /> }, 
  { name: "iOS Native", icon: <SiIos /> }, { name: "Android OS", icon: <SiAndroid /> },
];

const ROW_2 = [
  { name: "Python 3", icon: <SiPython /> }, { name: "TensorFlow AI", icon: <SiTensorflow /> }, 
  { name: "OpenCV Vision", icon: <SiOpencv /> }, { name: "Node.js Env", icon: <SiNodedotjs /> },
  { name: "Google Firebase", icon: <SiFirebase /> }, { name: "GraphQL APIs", icon: <SiGraphql /> }, 
  { name: "Supabase DB", icon: <SiSupabase /> }, { name: "Prisma Cloud", icon: <SiPrisma /> },
];

const ROW_3 = [
  { name: "Figma Prototyping", icon: <SiFigma /> }, { name: "UI Design", icon: <SiFigma /> }, 
  { name: "Git Version Control", icon: <FaGitAlt /> }, { name: "GitHub Actions", icon: <SiGithubactions /> },
  { name: "Docker Containers", icon: <SiDocker /> }, { name: "Vercel Hosting", icon: <SiVercel /> }, 
  { name: "PostgreSQL", icon: <SiPostgresql /> }, { name: "MongoDB Atlas", icon: <SiMongodb /> },
];

const BIO_PARAGRAPHS = [
  `I'm a Computer Science graduate from Visvesvaraya Technological University, specializing in building cross-platform mobile applications along with modern web and AI-powered experiences.`,
  `I design and develop high-performance mobile apps that are fast, scalable, and visually refined — while also creating supporting web platforms and intelligent features powered by AI.`,
  `My work spans the full product lifecycle — from idea and design to development and deployment — with a strong focus on performance, usability, and seamless user experience.`,
];

const HIGHLIGHT_WORDS = ["cross-platform", "AI-powered", "high-performance", "full product lifecycle", "performance", "seamless user experience"];

function highlightText(text: string): React.ReactNode {
  let result: React.ReactNode = text;
  const parts = text.split(new RegExp(`(${HIGHLIGHT_WORDS.join("|")})`, "gi"));
  return parts.map((part, i) =>
    HIGHLIGHT_WORDS.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className={styles.highlight}>{part}</span>
    ) : (
      part
    )
  );
}

/* ===== STAT COUNTER ===== */
function StatCounter({ value, suffix, label, inView }: { value: number; suffix: string; label: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div className={styles.statItem}>
      <span className={styles.statValue}>
        {count}{suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUpVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const cardVariants: any = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section ref={sectionRef} id="about" className={`${styles.about} section`}>
      {/* Section glow */}
      <div className={styles.sectionGlow} aria-hidden="true" />

      <div className="container">
        {/* Section Label */}
        <motion.div
          className={styles.sectionLabel}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.labelDot} />
          About Me
        </motion.div>

        {/* Heading */}
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          I don&apos;t just{" "}
          <span className="gradient-text">build applications</span>
          <br />I craft digital{" "}
          <span className="gradient-text-nebula">experiences.</span>
        </motion.h2>

        {/* Two-column layout */}
        <div className={styles.grid}>
          {/* Left: Bio */}
          <motion.div
            className={styles.bioColumn}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10px" }}
          >
            {BIO_PARAGRAPHS.map((para, i) => (
              <motion.p key={i} className={styles.bioParagraph} variants={fadeUpVariants}>
                {highlightText(para)}
              </motion.p>
            ))}

            {/* CTA */}
            <motion.div className={styles.bioCtas} variants={fadeUpVariants}>
              <a
                href="#contact"
                className={styles.primaryCta}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                aria-label="Get in touch with Shanil"
              >
                <span>Get in Touch</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="https://github.com/Muhammedshanilck"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryCta}
                aria-label="View Shanil's GitHub profile"
              >
                View GitHub
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Stats + Skills */}
          <motion.div
            className={styles.rightColumn}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Stats */}
            <div ref={statsRef} className={styles.statsGrid}>
              {STATS.map((stat) => (
                <StatCounter key={stat.label} {...stat} inView={statsInView} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Infinity Scroll */}
        <motion.div
           id="skills"
           className={styles.skillsSection}
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div className={styles.skillsHeaderContainer} variants={fadeUpVariants}>
            <h2 className={styles.skillsTitle}>
              Technical <span className={styles.skillsHighlight}>Arsenal</span>
            </h2>
            <p className={styles.skillsSubtitle}>
              Technologies I use to build scalable and premium experiences
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <InfiniteSkills items={ROW_1} duration={40} />
            <InfiniteSkills items={ROW_2} duration={35} reverse />
            <InfiniteSkills items={ROW_3} duration={45} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
