'use client';

import { useState, useRef, useEffect } from "react";
import { PERSONAL_INFO, STATISTICS, CORE_STRENGTHS, TIMELINE_ABOUT } from "@/lib/data/constants";
import { motion, AnimatePresence, MotionConfig, animate, useInView } from "framer-motion";
import { MapPin } from "lucide-react";

/* Counts a value like "10+" or "99.9%" up from zero when it scrolls into view */
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [text, setText] = useState(String(value));

  useEffect(() => {
    if (!inView) return;
    const m = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const controls = animate(0, parseFloat(num), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setText(`${pre}${v.toFixed(decimals)}${post}`),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{text}</span>;
}

const TABS = [
  { id: "strengths", label: "Core strengths" },
  { id: "timeline", label: "Timeline" },
];

export default function About() {
  const [tab, setTab] = useState("strengths");
  const initials = PERSONAL_INFO.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="bg-app c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* ---------- Left: sticky bio ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]">
              Clean architecture, shipped as fast and dependable web apps.
            </h2>

            <div className="flex items-center gap-4">
              <div className="bg-brand c-brand-ink flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold">
                {initials}
              </div>
              <div>
                <p className="font-bold">{PERSONAL_INFO.name}</p>
                <p className="c-muted text-sm flex items-center gap-1.5">
                  Full stack developer
                  <span aria-hidden>/</span>
                  <MapPin size={13} /> Delhi, IN
                </p>
              </div>
            </div>

            <div className="space-y-4 c-muted text-base leading-relaxed max-w-prose">
              <p>
                I design and deploy responsive full-stack applications. With a foundation in computer
                science and a strong algorithms background, I build codebases that stay readable and
                perform smoothly on every device.
              </p>
              <p>
                Whether it&apos;s interactive UI in React and Next.js, REST APIs backed by MongoDB, or
                request routing in Node and Express, I aim for software people can rely on.
              </p>
            </div>
          </motion.div>

          {/* ---------- Right: stats + tabs ---------- */}
          <div className="lg:col-span-7 space-y-12">
            {/* Stats: hairline grid, counts up on view */}
            <div className="bd-line grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-[var(--line)]">
              {STATISTICS.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-surface p-6 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--accent)_8%,var(--surface))]"
                >
                  <div className="c-brand text-4xl sm:text-5xl font-extrabold tracking-tight">
                    <CountUp value={stat.value} />
                  </div>
                  <div className="mt-2 font-bold">{stat.label}</div>
                  <div className="c-muted mt-0.5 text-sm">{stat.detail}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div role="tablist" className="bd-line flex gap-8 border-b">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={`relative pb-3 text-lg font-bold transition-colors ${
                      tab === t.id ? "c-ink" : "c-muted hover:text-[color:var(--ink)]"
                    }`}
                  >
                    {t.label}
                    {tab === t.id && (
                      <motion.span
                        layoutId="about-tab-underline"
                        className="bg-brand absolute inset-x-0 -bottom-px h-0.5"
                      />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {tab === "strengths" ? (
                    <ul>
                      {CORE_STRENGTHS.map((s, i) => (
                        <li
                          key={i}
                          className="bd-line group relative grid gap-1 border-b py-5 pl-5 sm:grid-cols-[1fr_1.5fr] sm:gap-8"
                        >
                          <span className="bg-brand absolute left-0 top-5 bottom-5 w-0.5 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100" />
                          <strong className="font-bold transition-colors group-hover:text-[color:var(--accent)]">
                            {s.title}
                          </strong>
                          <span className="c-muted text-sm leading-relaxed">{s.desc}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ol>
                      {TIMELINE_ABOUT.map((m, i) => (
                        <li
                          key={i}
                          className="bd-line grid grid-cols-[5rem_1fr] gap-4 border-b py-5 sm:grid-cols-[7rem_1fr]"
                        >
                          <span className="c-brand2 font-bold">{m.year}</span>
                          <div>
                            <h3 className="font-bold">{m.event}</h3>
                            <p className="c-muted mt-0.5 text-sm leading-relaxed">{m.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}