'use client';

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/data/constants";
import {
  Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle, XCircle, Copy, Check,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const SUBJECT_IDEAS = ["Job opportunity", "Project inquiry", "Just saying hi"];

const FIELD_BASE =
  "bd-line c-ink w-full border-b bg-transparent py-3 text-base outline-none transition-colors placeholder:text-[color:var(--muted)]/60 focus:border-[color:var(--accent)]";

/* Underline-style field with an inline error message */
function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500"
          >
            <AlertCircle size={13} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sendError, setSendError] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email address";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const pickSubject = (subject) => {
    setFormData((prev) => ({ ...prev, subject }));
    if (errors.subject) setErrors((prev) => ({ ...prev, subject: "" }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSendError("");
    setLoading(true);

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Failed to send message. Please try again later.");
      setTimeout(() => setSendError(""), 5000);
    } finally {
      setLoading(false);
    }
  };

  const details = [
    { Icon: Phone, label: "Phone", value: PERSONAL_INFO.phone },
    { Icon: MapPin, label: "Location", value: PERSONAL_INFO.location },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="bg-surface c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* ---------- Left: info ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]">
              Let&apos;s build something together.
            </h2>
            <p className="c-muted max-w-md leading-relaxed">
              I&apos;m interested in full-stack, frontend and backend engineering roles. If you have
              an application to build or just want to connect, send me a message.
            </p>

            <ul className="bd-line border-t">
              {/* Email with one-click copy */}
              <li className="bd-line flex items-center justify-between gap-4 border-b py-4">
                <div className="flex items-center gap-4 min-w-0">
                  <Mail size={18} className="c-brand2 shrink-0" aria-hidden />
                  <div className="min-w-0">
                    <p className="c-muted text-xs">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate font-bold transition-colors hover:text-[color:var(--accent)]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="bd-line c-muted inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </li>

              {details.map(({ Icon, label, value }) => (
                <li key={label} className="bd-line flex items-center gap-4 border-b py-4">
                  <Icon size={18} className="c-brand2 shrink-0" aria-hidden />
                  <div>
                    <p className="c-muted text-xs">{label}</p>
                    <p className="font-bold">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              {[
                { href: SOCIAL_LINKS.github, label: "GitHub profile", Icon: FaGithub },
                { href: SOCIAL_LINKS.linkedin, label: "LinkedIn profile", Icon: FaLinkedin },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="bd-line c-muted rounded-full border p-3 transition hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ---------- Right: form ---------- */}
          <div className="lg:col-span-7">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    className={`${FIELD_BASE} ${errors.name ? "border-red-400" : ""}`}
                  />
                </Field>

                <Field id="email" label="Email address" error={errors.email}>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="johndoe@example.com"
                    autoComplete="email"
                    className={`${FIELD_BASE} ${errors.email ? "border-red-400" : ""}`}
                  />
                </Field>
              </div>

              <div>
                <Field id="subject" label="Subject" error={errors.subject}>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project inquiry / Job opening"
                    className={`${FIELD_BASE} ${errors.subject ? "border-red-400" : ""}`}
                  />
                </Field>
                <div className="mt-3 flex flex-wrap gap-2" aria-label="Subject suggestions">
                  {SUBJECT_IDEAS.map((idea) => {
                    const selected = formData.subject === idea;
                    return (
                      <button
                        key={idea}
                        type="button"
                        onClick={() => pickSubject(idea)}
                        aria-pressed={selected}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? "bg-brand c-brand-ink border-transparent"
                            : "bd-line c-muted hover:border-[color:var(--accent)] hover:text-[color:var(--ink)]"
                        }`}
                      >
                        {idea}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hello Kumar, I'd like to collaborate..."
                  className={`${FIELD_BASE} resize-none ${errors.message ? "border-red-400" : ""}`}
                />
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="bg-brand c-brand-ink group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg disabled:pointer-events-none disabled:opacity-70 sm:w-auto sm:min-w-56"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Toasts */}
        <AnimatePresence>
          {success && (
            <motion.div
              key="success-toast"
              role="status"
              initial={{ opacity: 0, y: 50, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 20, x: "-50%" }}
              className="bg-app bd-line fixed bottom-6 left-1/2 z-50 flex items-center gap-2.5 rounded-2xl border px-5 py-3 shadow-xl shadow-black/15"
            >
              <CheckCircle2 className="c-brand2 h-5 w-5 shrink-0" />
              <span className="c-ink text-sm font-bold">Message sent. Thank you!</span>
            </motion.div>
          )}
          {sendError && (
            <motion.div
              key="error-toast"
              role="alert"
              initial={{ opacity: 0, y: 50, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 20, x: "-50%" }}
              className="bg-app fixed bottom-6 left-1/2 z-50 flex items-center gap-2.5 rounded-2xl border border-red-400/60 px-5 py-3 shadow-xl shadow-black/15"
            >
              <XCircle className="h-5 w-5 shrink-0 text-red-500" />
              <span className="c-ink text-sm font-bold">{sendError}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}