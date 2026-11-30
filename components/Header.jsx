'use client';

import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import useScrollPosition from "@/hooks/useScrollPosition";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { NAV_LINKS, PERSONAL_INFO } from "@/lib/data/constants";
import { Sun, Moon, Menu, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
} from "framer-motion";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const scrollPosition = useScrollPosition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Reading progress bar along the very top of the page
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const activeSection = useIntersectionObserver(
    NAV_LINKS.map((link) => link.hash.replace("#", ""))
  );

  const isScrolled = scrollPosition > 20;
  const initials = PERSONAL_INFO.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  const handleLinkClick = (e, hash) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", hash);
    }
  };

  const isActiveLink = (hash) => {
    const name = hash.replace("#", "");
    return activeSection === name || (activeSection === "" && name === "home");
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="bg-brand fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
      >
        {/* Bar: full-width at the top, shrinks into a floating pill on scroll */}
        <div
          className={`mx-auto flex items-center justify-between border transition-all duration-300 ${
            isScrolled
              ? "max-w-4xl rounded-full px-5 py-2.5 shadow-lg shadow-black/10 backdrop-blur-md bd-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)]"
              : "max-w-7xl rounded-full border-transparent px-3 py-3"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="c-ink group flex items-center gap-2 text-xl font-extrabold tracking-tight"
            aria-label="Back to top"
          >
            {initials}
            <span className="bg-brand h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150" />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.hash);
              return (
                <a
                  key={link.hash}
                  href={link.hash}
                  onClick={(e) => handleLinkClick(e, link.hash)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "c-ink" : "c-muted hover:text-[color:var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="bd-line c-muted flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
              aria-label="Toggle theme"
            >
              {mounted ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.span>
                </AnimatePresence>
              ) : (
                <span className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="bd-line c-muted flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] md:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="bd-line bg-app mx-auto mt-2 max-w-4xl overflow-hidden rounded-3xl border p-3 shadow-xl shadow-black/10 md:hidden"
            >
              <ul>
                {NAV_LINKS.map((link, i) => {
                  const active = isActiveLink(link.hash);
                  return (
                    <motion.li
                      key={link.hash}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <a
                        href={link.hash}
                        onClick={(e) => handleLinkClick(e, link.hash)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-xl font-bold transition-colors ${
                          active ? "c-brand" : "c-ink hover:bg-[color:var(--surface)]"
                        }`}
                      >
                        {link.label}
                        {active && <span className="bg-brand h-2 w-2 rounded-full" />}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  );
}