'use client';

import { PERSONAL_INFO, SOCIAL_LINKS, NAV_LINKS } from "@/lib/data/constants";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail, ArrowUp, ArrowUpRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, hash) => {
    e.preventDefault();
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer className="bg-app c-ink bd-line relative overflow-hidden border-t pt-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Call to action */}
            <div>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="group inline-flex items-start gap-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]"
              >
                <span className="transition-colors group-hover:text-[color:var(--accent)]">
                  Have an idea?
                  <br />
                  Say hello.
                </span>
                <ArrowUpRight
                  className="c-brand mt-1 h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-12 sm:w-12"
                  aria-hidden
                />
              </a>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-8 md:items-end">
              <nav className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.hash}
                    href={link.hash}
                    onClick={(e) => handleLinkClick(e, link.hash)}
                    className="c-muted group relative text-sm font-semibold transition-colors hover:text-[color:var(--ink)]"
                  >
                    {link.label}
                    <span className="bg-brand absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                {[
                  { href: SOCIAL_LINKS.github, label: "GitHub", Icon: FaGithub, external: true },
                  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", Icon: FaLinkedin, external: true },
                  { href: SOCIAL_LINKS.email, label: "Email", Icon: Mail, external: false },
                ].map(({ href, label, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={label}
                    className="bd-line c-muted rounded-full border p-3 transition hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                  >
                    <Icon size={18} />
                  </a>
                ))}

                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleScrollToTop}
                  aria-label="Scroll to top"
                  className="bg-brand c-brand-ink ml-2 rounded-full p-3 shadow-lg shadow-black/10"
                >
                  <ArrowUp size={18} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized name: fills with the accent color on hover */}
        <div
          aria-hidden
          className="mt-16 select-none overflow-hidden px-4 text-center"
        >
          <p
            className="whitespace-nowrap font-extrabold leading-[0.85] tracking-tighter text-[13vw] transition-colors duration-500 text-[color:color-mix(in_srgb,var(--line)_70%,transparent)] hover:text-[color:var(--accent)]"
            style={{ marginBottom: "-0.12em" }}
          >
            {PERSONAL_INFO.name}
          </p>
        </div>

        <div className="bd-line border-t">
          <p className="c-muted max-w-7xl mx-auto px-6 py-5 text-xs">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </MotionConfig>
  );
}