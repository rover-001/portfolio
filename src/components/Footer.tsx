import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send, X } from "lucide-react";
import { FOUNDER } from "@/data/portfolio";
import BlurText from "./BlurText/BlurText";
import ShinyText from "./ShinyText/ShinyText";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_LINKS = [
  { label: "GitHub", href: FOUNDER.github },
  { label: "LinkedIn", href: FOUNDER.linkedin },
  { label: "Discord", href: FOUNDER.discord },
  { label: "Resume", href: FOUNDER.resume },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      return document.execCommand("copy");
    } finally {
      document.body.removeChild(input);
    }
  }
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const footerRef = useRef<HTMLElement>(null);
  const sigRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const draftTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
    };
  }, []);

  const mailtoDraft = useMemo(() => {
    const subject = name.trim()
      ? `Project inquiry from ${name.trim()}`
      : "Let's talk";
    const bodyLines = [
      message.trim(),
      "",
      `— ${name.trim() || "Sender"}`,
      email.trim() ? `Reply to: ${email.trim()}` : "",
    ].filter(Boolean);
    const params = new URLSearchParams({
      subject,
      body: bodyLines.join("\n"),
    });
    return `mailto:${FOUNDER.email}?${params.toString()}`;
  }, [name, email, message]);

  const draftPlainText = useMemo(() => {
    return [
      `To: ${FOUNDER.email}`,
      `From: ${name.trim()} <${email.trim()}>`,
      `Subject: Project inquiry from ${name.trim()}`,
      "",
      message.trim(),
    ].join("\n");
  }, [name, email, message]);

  const handleFooterMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    footerRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    footerRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);

    if (sigRef.current) {
      const sRect = sigRef.current.getBoundingClientRect();
      sigRef.current.style.setProperty("--sx", `${e.clientX - sRect.left}px`);
      sigRef.current.style.setProperty("--sy", `${e.clientY - sRect.top}px`);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextSafe(FOUNDER.email);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyDraft = async () => {
    const ok = await copyTextSafe(draftPlainText);
    if (!ok) return;
    setDraftCopied(true);
    if (draftTimerRef.current) window.clearTimeout(draftTimerRef.current);
    draftTimerRef.current = window.setTimeout(() => setDraftCopied(false), 2200);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Tell me a little more (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    window.location.href = mailtoDraft;
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="site-footer"
      aria-label="Let's talk"
      onMouseMove={handleFooterMove}
    >
      <div className="footer-spotlight" aria-hidden="true" />

      <div className="exhibition-container footer-inner">
        <motion.div
          className="section-label-wrap footer-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="Let's Talk"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <motion.div
          className="footer-hero"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ type: "spring", stiffness: 210, damping: 20 }}
        >
          <h2 className="footer-thankyou">
            <BlurText
              text="Have something worth building? Let's talk."
              animateBy="words"
              direction="bottom"
              delay={60}
              blur={10}
              distance={26}
              trigger="view"
              color="#ffffff"
            />
          </h2>
          <p className="footer-note">
            Available for founding-level engineering, systems architecture, and
            ambitious product collaborations.
          </p>

          <div className="footer-cta-actions">
            <motion.button
              type="button"
              className="footer-primary-cta"
              aria-expanded={formOpen}
              aria-controls="contact-composer"
              onClick={() => {
                setFormOpen((prev) => !prev);
                if (submitted) setSubmitted(false);
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              {formOpen ? (
                <>
                  <X size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>Close message form</span>
                </>
              ) : (
                <>
                  <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span>Start a conversation</span>
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              className={`footer-copy-btn ${copied ? "is-copied" : ""}`}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </motion.button>
          </div>

          <AnimatePresence initial={false}>
            {formOpen && (
              <motion.div
                id="contact-composer"
                className="contact-composer-wrap"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {submitted ? (
                  <div className="contact-confirm" role="status">
                    <h3 className="contact-confirm-title">
                      Your email draft is ready.
                    </h3>
                    <p className="contact-confirm-copy">
                      If your mail app did not open automatically, use the
                      direct button below or copy the message draft.
                    </p>
                    <div className="contact-confirm-actions">
                      <a href={mailtoDraft} className="footer-primary-cta">
                        <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                        <span>Open email app</span>
                      </a>
                      <button
                        type="button"
                        className={`footer-copy-btn ${
                          draftCopied ? "is-copied" : ""
                        }`}
                        onClick={handleCopyDraft}
                      >
                        {draftCopied ? (
                          <>
                            <Check size={14} strokeWidth={2} aria-hidden="true" />
                            <span>Draft copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>Copy draft</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="contact-text-btn"
                        onClick={handleReset}
                      >
                        Write another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="contact-field-grid">
                      <div className="contact-field">
                        <label htmlFor="contact-name" className="contact-label">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="Your name"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className="contact-input"
                        />
                        {errors.name && (
                          <span
                            id="contact-name-error"
                            role="alert"
                            className="contact-error"
                          >
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email" className="contact-label">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
                            }
                          }}
                          placeholder="you@company.com"
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className="contact-input"
                        />
                        {errors.email && (
                          <span
                            id="contact-email-error"
                            role="alert"
                            className="contact-error"
                          >
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-message" className="contact-label">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({
                              ...prev,
                              message: undefined,
                            }));
                          }
                        }}
                        placeholder="What are you building, and how can I help?"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className="contact-input contact-textarea"
                      />
                      {errors.message && (
                        <span
                          id="contact-message-error"
                          role="alert"
                          className="contact-error"
                        >
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <div className="contact-submit-row">
                      <button type="submit" className="footer-primary-cta">
                        <span>Prepare email draft</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </button>
                      <span className="contact-hint">
                        Opens your default email client addressed to{" "}
                        {FOUNDER.email}
                      </span>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="footer-email-row">
            <motion.a
              href={`mailto:${FOUNDER.email}`}
              className="footer-email-link"
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
            >
              <span className="footer-email-text">{FOUNDER.email}</span>
              <ArrowUpRight
                size={26}
                strokeWidth={1.5}
                className="footer-email-arrow"
                aria-hidden="true"
              />
            </motion.a>
          </div>

          <nav className="footer-social-row" aria-label="Additional links">
            {CONTACT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.6}
                  className="hero-social-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </motion.div>

        <motion.div
          ref={sigRef}
          className="footer-signature-wrap"
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ type: "spring", stiffness: 190, damping: 20 }}
          aria-hidden="true"
        >
          <span className="footer-signature">{FOUNDER.name}</span>
          <span className="footer-signature footer-signature-lit">
            {FOUNDER.name}
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
