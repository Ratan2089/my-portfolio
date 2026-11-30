'use client';

import { useState } from "react";
import { PROJECTS } from "@/lib/data/constants";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";

const FILTERS = ["All", "Frontend", "Full Stack", "Next.js", "React"];

const toArray = (c) => (Array.isArray(c) ? c : [c]);

/* Image that tilts toward the cursor and reveals a "Live demo" button on hover */
function TiltImage({ project }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} live demo`}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="bd-line bg-surface group relative block aspect-video overflow-hidden rounded-2xl border shadow-xl shadow-black/5"
    >
      <Image
        src={project.image}
        alt={project.name}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        className="absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent 60%)" }}
      >
        <span className="bg-brand c-brand-ink inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold">
          Live demo
          <ArrowUpRight size={16} />
        </span>
      </span>
    </motion.a>
  );
}

function ProjectCard({ project }) {
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-5"
    >
      <TiltImage project={project} />

      <div className="space-y-4">
        <div>
          <p className="c-brand2 text-sm font-bold">{toArray(project.category).join(", ")}</p>
          <h3 className="mt-1 text-2xl font-bold tracking-tight">{project.name}</h3>
          <p className="c-muted mt-2 line-clamp-3 leading-relaxed">{project.description}</p>
        </div>

        {/* Features expand on demand */}
        <div>
          <button
            type="button"
            onClick={() => setShowFeatures((s) => !s)}
            aria-expanded={showFeatures}
            className="c-ink group inline-flex items-center gap-2 text-sm font-bold"
          >
            <Plus
              size={16}
              className={`c-brand transition-transform duration-300 ${showFeatures ? "rotate-45" : ""}`}
            />
            <span className="transition-colors group-hover:text-[color:var(--accent)]">
              Key features
            </span>
          </button>
          <AnimatePresence initial={false}>
            {showFeatures && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                {project.features.map((f, i) => (
                  <li key={i} className="c-muted flex gap-3 pt-2.5 text-sm leading-relaxed first:pt-3">
                    <span className="bg-brand mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {f}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.techStack.map((tech, i) => (
            <li
              key={i}
              className="bd-line c-muted rounded-full border px-3 py-1 text-xs font-semibold transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 pt-1">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="c-ink inline-flex items-center gap-2 text-sm font-bold transition-colors hover:text-[color:var(--accent)]"
          >
            <FaGithub size={16} />
            Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="c-ink inline-flex items-center gap-1.5 text-sm font-bold transition-colors hover:text-[color:var(--accent)]"
          >
            Live demo
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === "All") return true;
    const categories = toArray(project.category);
    if (activeFilter === "Frontend") {
      return (
        categories.includes("Frontend") ||
        categories.includes("React") ||
        categories.includes("Next.js")
      );
    }
    return categories.includes(activeFilter);
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="bg-app c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]"
          >
            Things I&apos;ve built and shipped
          </motion.h2>

          {/* Filters */}
          <div role="tablist" aria-label="Project filters" className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative pb-2 text-base font-bold transition-colors ${
                  activeFilter === filter ? "c-ink" : "c-muted hover:text-[color:var(--ink)]"
                }`}
              >
                {filter}
                {activeFilter === filter && (
                  <motion.span
                    layoutId="projects-filter-underline"
                    className="bg-brand absolute inset-x-0 bottom-0 h-0.5"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="c-muted mt-14">No projects in this category yet. Try another filter.</p>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}