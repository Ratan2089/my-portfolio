'use client';

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig, animate } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/data/constants";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaServer, FaCode, FaPython } from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiRedux, SiExpress, SiMongodb,
  SiPostman, SiVercel, SiJsonwebtokens, SiCplusplus, SiRedis,
} from "react-icons/si";

/* Icons per skill name (as named in SKILL_CATEGORIES). Unknown names fall back to a code icon. */
const ICONS = {
  "React": FaReact,
  "Next.js": SiNextdotjs,
  "JavaScript": FaJs,
  "C++": SiCplusplus,
  "Python": FaPython,
  "Redis": SiRedis,
  "HTML": FaHtml5,
  "CSS": FaCss3Alt,
  "Tailwind": SiTailwindcss,
  "Redux": SiRedux,
  "Node.js": FaNodeJs,
  "Express": SiExpress,
  "REST API": FaServer,
  "JWT": SiJsonwebtokens,
  "MongoDB": SiMongodb,
  "Git": FaGitAlt,
  "GitHub": FaGithub,
  "VS Code": FaCode,
  "Postman": SiPostman,
  "Vercel": SiVercel,
};

/* Brand colours. `adaptive` marks black/white brand marks that follow the theme. */
const COLOR_MAP = {
  "React": { color: "#61DAFB" },
  "Next.js": { adaptive: true },
  "JavaScript": { color: "#F7DF1E" },
  "C++": { color: "#00599C" },
  "Python": { color: "#3776AB" },
  "Redis": { color: "#DC382D" },
  "HTML": { color: "#E34F26" },
  "CSS": { color: "#1572B6" },
  "Tailwind": { color: "#38BDF8" },
  "Redux": { color: "#764ABC" },
  "Node.js": { color: "#68A063" },
  "Express": { adaptive: true },
  "REST API": { color: "#00D8A8" },
  "JWT": { color: "#FB015B" },
  "MongoDB": { color: "#4DB33D" },
  "Git": { color: "#F05032" },
  "GitHub": { adaptive: true },
  "VS Code": { color: "#007ACC" },
  "Postman": { color: "#FF6C37" },
  "Vercel": { adaptive: true },
};

const DEFAULT_ENTRY = { color: "#38BDF8" };

// Category label: adjust if your constants use a different key
const groupLabel = (g) => g.title ?? g.category ?? g.name ?? "Skills";

/* De-duplicated skills, each remembering which categories it belongs to */
function getSkills() {
  const map = new Map();
  SKILL_CATEGORIES.forEach((group) => {
    const label = groupLabel(group);
    group.skills.forEach((skill) => {
      if (map.has(skill.name)) {
        map.get(skill.name).groups.push(label);
        return;
      }
      map.set(skill.name, {
        name: skill.name,
        progress: skill.progress ?? 75,
        groups: [label],
        ...(COLOR_MAP[skill.name] || DEFAULT_ENTRY),
      });
    });
  });
  return [...map.values()];
}

const SEGMENTS = 10;

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const tileVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/* One skill: brand icon, name, counting percentage, 10-segment meter, cursor spotlight */
function SkillTile({ skill, index }) {
  const ref = useRef(null);
  const Icon = ICONS[skill.name] || FaCode;
  const color = skill.adaptive ? "var(--ink)" : skill.color;
  const p = Math.max(0, Math.min(100, skill.progress));
  const filled = Math.round((p / 100) * SEGMENTS);

  const [shown, setShown] = useState(0);
  useEffect(() => {
    const controls = animate(0, p, {
      duration: 0.9,
      delay: index * 0.05,
      ease: "easeOut",
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [p, index]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      variants={tileVariants}
      onMouseMove={onMove}
      style={{ "--c": color }}
      className="bg-app bd-line group relative overflow-hidden rounded-2xl border p-5 transition-colors duration-300 hover:border-[color:var(--c)]"
    >
      {/* Spotlight that follows the cursor, tinted with the skill's colour */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(200px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--c) 20%, transparent), transparent 70%)",
        }}
      />

      <div className="relative">
        <div className="flex items-start justify-between">
          <Icon
            size={30}
            aria-hidden
            style={{ color }}
            className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
          />
          <span className="c-muted text-sm font-bold tabular-nums">{shown}%</span>
        </div>

        <h3 className="mt-5 text-lg font-bold">{skill.name}</h3>

        <div
          className="mt-3 flex gap-1"
          role="img"
          aria-label={`${skill.name} proficiency ${p} percent`}
        >
          {Array.from({ length: SEGMENTS }).map((_, i) => {
            const on = i < filled;
            return (
              <motion.span
                key={i}
                initial={{ scaleY: 0.3, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ delay: index * 0.05 + i * 0.045, duration: 0.3 }}
                className={`h-2 flex-1 origin-bottom rounded-full ${on ? "" : "bg-[color:var(--line)]"}`}
                style={on ? { background: color } : undefined}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const skills = getSkills();
  const labels = ["All", ...new Set(SKILL_CATEGORIES.map(groupLabel))];
  const [active, setActive] = useState("All");

  const countFor = (label) =>
    label === "All" ? skills.length : skills.filter((s) => s.groups.includes(label)).length;

  const visible = active === "All" ? skills : skills.filter((s) => s.groups.includes(active));
  const average = visible.length
    ? Math.round(visible.reduce((sum, s) => sum + s.progress, 0) / visible.length)
    : 0;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        className="bg-surface c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: heading + category switcher */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]">
                The tools I build with
              </h2>
              <p className="c-muted mt-4">Pick a category to explore.</p>
            </motion.div>

            <div
              role="tablist"
              aria-label="Skill categories"
              aria-orientation="vertical"
              className="-mx-6 mt-8 flex overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
            >
              {labels.map((label) => {
                const isActive = active === label;
                return (
                  <button
                    key={label}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(label)}
                    className="group relative flex shrink-0 items-baseline gap-3 whitespace-nowrap px-4 py-3 text-left lg:justify-between lg:px-5"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-category-marker"
                        className="bg-brand absolute inset-x-0 bottom-0 h-0.5 lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-0.5"
                      />
                    )}
                    <span
                      className={`text-xl font-bold tracking-tight transition-colors lg:text-3xl ${
                        isActive ? "c-ink" : "c-muted group-hover:text-[color:var(--ink)]"
                      }`}
                    >
                      {label}
                    </span>
                    <span
                      className={`text-sm font-semibold tabular-nums transition-colors ${
                        isActive ? "c-brand" : "c-muted"
                      }`}
                    >
                      {countFor(label)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: skill tiles */}
          <div className="lg:col-span-8">
            <p className="c-muted mb-5 text-sm font-semibold" aria-live="polite">
              {visible.length} skills, average {average}%
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
              >
                {visible.map((skill, i) => (
                  <SkillTile key={skill.name} skill={skill} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}