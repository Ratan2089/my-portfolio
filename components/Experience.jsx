'use client';

import { useState } from "react";
import { EXPERIENCE } from "@/lib/data/constants";
import { Plus } from "lucide-react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

export default function Experience() {
  // First role starts open; click a row to expand or collapse it.
  const [open, setOpen] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
        className="bg-app c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Heading (sticks while the list scrolls) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-4 lg:sticky lg:top-28 self-start"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]">
              Where I&apos;ve worked
            </h2>
          </motion.div>

          {/* Roles */}
          <ol className="lg:col-span-8 bd-line border-t">
            {EXPERIENCE.map((exp, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className="bd-line border-b">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-panel-${i}`}
                    className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left sm:grid-cols-[9rem_1fr_auto] sm:gap-x-8"
                  >
                    <span className="c-brand2 text-sm font-bold col-span-2 sm:col-span-1">
                      {exp.duration}
                    </span>
                    <span>
                      <span className="block text-xl sm:text-2xl font-bold transition-colors group-hover:text-[color:var(--accent)]">
                        {exp.role}
                      </span>
                      <span className="c-muted">{exp.company}</span>
                    </span>
                    <Plus
                      size={22}
                      aria-hidden
                      className={`c-brand self-center transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`exp-panel-${i}`}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-6 pb-8 sm:pl-[calc(9rem+2rem)]">
                          <ul className="space-y-3">
                            {exp.responsibilities.map((resp, r) => (
                              <li key={r} className="c-muted flex gap-3 text-sm leading-relaxed">
                                <span className="bg-brand mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.achievements && (
                            <div className="flex gap-4">
                              <span className="bg-brand w-0.5 shrink-0 rounded-full" />
                              <div>
                                <p className="text-sm font-bold">Key achievement</p>
                                <p className="c-muted mt-1 text-sm leading-relaxed">
                                  {exp.achievements}
                                </p>
                              </div>
                            </div>
                          )}

                          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                            {exp.technologies.map((tech, t) => (
                              <li
                                key={t}
                                className="bd-line c-muted rounded-full border px-3 py-1 text-xs font-semibold transition-colors hover:border-[var(--accent)] hover:text-[color:var(--ink)]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}