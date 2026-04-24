"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import styles from "./Contact.module.css";

/* ===== SOCIAL LINKS ===== */
const SOCIAL_LINKS = [
  {
    id: "email",
    label: "Email",
    value: "muhammedshanilck1111@gmail.com",
    href: "mailto:muhammedshanilck1111@gmail.com",
    color: "#5b8cff",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "muhammed-shanil-ck",
    href: "https://linkedin.com/in/muhammed-shanil-ck",
    color: "#0a66c2",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    value: "Muhammedshanilck",
    href: "https://github.com/Muhammedshanilck",
    color: "#e2e8f0",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "shanil_.___",
    href: "https://www.instagram.com/shanil_.___",
    color: "#e1306c",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+91 6238 629 687",
    href: "https://wa.me/916238629687",
    color: "#25d366",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 6238 629 687",
    href: "tel:+916238629687",
    color: "#7fd6ff",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.29 5.29l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/* ===== FLOATING LABEL INPUT ===== */
function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
  multiline,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className={`${styles.fieldWrapper} ${isActive ? styles.fieldActive : ""} ${focused ? styles.fieldFocused : ""}`}>
      <label htmlFor={id} className={styles.floatLabel}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          className={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          rows={5}
          aria-required={required}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          aria-required={required}
        />
      )}
    </div>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [formState, setFormState] = useState<FormState>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: keyof FormData) => (v: string) =>
    setForm((f) => ({ ...f, [field]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setFormState("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }

    setTimeout(() => setFormState("idle"), 5000);
  };

  const containerVariants: any = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="contact" className={`${styles.contact} section`}>
      {/* Background glows */}
      <div className={styles.glowLeft} aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />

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
          Get In Touch
        </motion.div>

        <div className={styles.grid}>
          {/* Left Column */}
          <motion.div
            className={styles.leftCol}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.h2 className={styles.heading} variants={fadeUp}>
              Let&apos;s build something{" "}
              <span className="gradient-text">great</span>{" "}
              together.
            </motion.h2>

            <motion.p className={styles.subtext} variants={fadeUp}>
              Whether you have a project in mind, a job opportunity,
              or just want to connect — I&apos;d love to hear from you.
              Drop me a message or reach out via any platform below.
            </motion.p>

            {/* Social Pills */}
            <motion.div className={styles.socialGrid} variants={containerVariants}>
              {SOCIAL_LINKS.map((link) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={styles.socialPill}
                  style={{ "--pill-color": link.color } as React.CSSProperties}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label={`Contact via ${link.label}: ${link.value}`}
                  onMouseEnter={() => {}} // dummy to signal interactive to CustomCursor
                >
                  <span className={styles.pillIcon}>{link.icon}</span>
                  <div className={styles.pillText}>
                    <span className={styles.pillLabel}>{link.label}</span>
                    <span className={styles.pillValue}>{link.value}</span>
                  </div>
                  <svg className={styles.pillArrow} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column — Form */}
          <motion.div
            className={styles.rightCol}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className={styles.formCard}>
              <div className={styles.formCardHeader}>
                <h3 className={styles.formTitle}>Send a Message</h3>
                <p className={styles.formSubtitle}>I&apos;ll get back to you within 24 hours.</p>
              </div>

              {formState === "success" ? (
                <motion.div
                  className={styles.successState}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  role="status"
                  aria-live="polite"
                >
                  <div className={styles.successIcon} aria-hidden="true">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="20" fill="rgba(91,140,255,0.15)" />
                      <path d="M12 20L17.5 25.5L28 15" stroke="#5b8cff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h4>Message sent!</h4>
                  <p>Thanks for reaching out, {form.name || "there"}. I&apos;ll be in touch soon.</p>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className={styles.form}
                  noValidate
                  aria-label="Contact form"
                >
                  <div className={styles.formRow}>
                    <FloatingInput
                      id="contact-name"
                      label="Your Name"
                      value={form.name}
                      onChange={updateField("name")}
                      required
                    />
                    <FloatingInput
                      id="contact-email"
                      label="Email Address"
                      type="email"
                      value={form.email}
                      onChange={updateField("email")}
                      required
                    />
                  </div>

                  <FloatingInput
                    id="contact-subject"
                    label="Subject"
                    value={form.subject}
                    onChange={updateField("subject")}
                    required
                  />

                  <FloatingInput
                    id="contact-message"
                    label="Message"
                    value={form.message}
                    onChange={updateField("message")}
                    required
                    multiline
                  />

                  {formState === "error" && (
                    <p className={styles.errorMsg} role="alert">
                      Something went wrong. Please try again or email me directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    className={`${styles.submitBtn} ${formState === "loading" ? styles.submitLoading : ""}`}
                    disabled={formState === "loading"}
                    aria-label={formState === "loading" ? "Sending message..." : "Send message"}
                  >
                    {formState === "loading" ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        className={styles.footer}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p>
          Crafted with{" "}
          <span className="gradient-text" aria-label="love">♥</span>{" "}
          by{" "}
          <span className="gradient-text">Muhammed Shanil CK</span>
        </p>
        <p className={styles.footerSub}>© {new Date().getFullYear()} · Built to impress.</p>
      </motion.footer>
    </section>
  );
}
