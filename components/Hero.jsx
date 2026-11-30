'use client';

import { useState, useEffect, useRef } from "react";
import {
  PERSONAL_INFO, SOCIAL_LINKS, STATISTICS, CORE_STRENGTHS, TIMELINE_ABOUT,
  EXPERIENCE, ACADEMICS, PROJECTS, SKILL_CATEGORIES,
} from "@/lib/data/constants";
import { useTheme } from "./ThemeProvider";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";
import { Mail, ArrowRight, Download } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const STACK = [
  { name: "React", Icon: FaReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: FaNodeJs },
  { name: "Express", Icon: SiExpress },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Tailwind", Icon: SiTailwindcss },
];

/* ---------- Terminal setup ---------- */
const T = {
  bg: "#0A1211",
  bar: "#0E1A19",
  line: "#1C2E2B",
  text: "#CFE3DE",
  muted: "#8FA6A1",
  accent: "#FFB23F",
  teal: "#5EEAD4",
};

const HELP = [
  ["about", "who I am, at a glance"],
  ["skills", "tech stack with proficiency"],
  ["projects", "things I've built"],
  ["experience", "where I've worked"],
  ["education", "academics"],
  ["timeline", "my journey so far"],
  ["contact", "get in touch"],
  ["resume", "open my resume"],
  ["github", "open my GitHub"],
  ["linkedin", "open my LinkedIn"],
  ["theme", "switch light / dark"],
  ["clear", "clear the screen"],
];
const COMMANDS = HELP.map(([c]) => c);

const bar = (p) => {
  const n = Math.round(p / 10);
  return { on: "█".repeat(n), off: "░".repeat(10 - n) };
};

const scrollToSection = (selector) => {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

/* One rendered line of terminal output */
function OutLine({ l, run }) {
  switch (l.t) {
    case "gap":
      return <div className="h-2" />;
    case "head":
      return <div className="font-bold" style={{ color: T.accent }}>{l.v}</div>;
    case "muted":
      return <div className="break-words" style={{ color: T.muted }}>{l.v}</div>;
    case "text":
      return <div className="whitespace-pre-wrap break-words" style={{ color: T.text }}>{l.v}</div>;
    case "kv":
      return (
        <div className="flex gap-3">
          <span className="w-24 shrink-0" style={{ color: T.teal }}>{l.k}</span>
          {l.href ? (
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="break-all underline decoration-dotted underline-offset-4 hover:brightness-125"
              style={{ color: T.text }}
            >
              {l.v}
            </a>
          ) : (
            <span className="break-words" style={{ color: T.text }}>{l.v}</span>
          )}
        </div>
      );
    case "bar": {
      const b = bar(l.value);
      return (
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 truncate" style={{ color: T.text }}>{l.label}</span>
          <span style={{ color: T.teal }}>{b.on}<span style={{ color: T.line }}>{b.off}</span></span>
          <span style={{ color: T.muted }}>{l.value}%</span>
        </div>
      );
    }
    case "cmd":
      return (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); run(l.c); }}
          className="flex gap-3 text-left transition hover:brightness-125"
        >
          <span className="w-24 shrink-0 underline decoration-dotted underline-offset-4" style={{ color: T.teal }}>{l.c}</span>
          <span style={{ color: T.muted }}>{l.d}</span>
        </button>
      );
    case "cmds":
      return (
        <div className="flex flex-wrap gap-2 pt-1">
          {l.list.map((c) => (
            <button
              key={c}
              type="button"
              onClick={(e) => { e.stopPropagation(); run(c); }}
              className="rounded px-2 py-0.5 text-xs transition hover:brightness-125"
              style={{ background: "#16282A", color: T.teal }}
            >
              {c}
            </button>
          ))}
        </div>
      );
    case "proj":
      return (
        <div className="mb-1.5">
          <span style={{ color: T.accent }}>{String(l.n).padStart(2, "0")} </span>
          <a
            href={l.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline decoration-dotted underline-offset-4 hover:brightness-125"
            style={{ color: "#fff" }}
          >
            {l.name}
          </a>
          <span style={{ color: T.muted }}> {l.stack} </span>
          <a href={l.github} target="_blank" rel="noopener noreferrer" className="hover:brightness-125" style={{ color: T.teal }}>
            [code]
          </a>
        </div>
      );
    default:
      return null;
  }
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const { theme, toggleTheme } = useTheme();

  /* ---------- Typing animation (roles) ---------- */
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRole = PERSONAL_INFO.roles[roleIndex];
  const typingSpeed = isDeleting ? 40 : 80;
  const holdTime = 2000;

  useEffect(() => {
    let timer;
    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), holdTime);
    } else if (isDeleting && displayedText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
      }, 0);
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? prev.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRole, roleIndex, typingSpeed]);

  /* ---------- Cursor spotlight ---------- */
  const sectionRef = useRef(null);
  const handleMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  /* ---------- Interactive terminal ---------- */
  const initials = PERSONAL_INFO.name.split(" ").map((w) => w[0]).join("").toLowerCase();

  const [history, setHistory] = useState([
    {
      cmd: "welcome",
      out: [
        { t: "muted", v: "Portfolio shell v1.0" },
        { t: "text", v: "Type a command, or click one:" },
        { t: "cmds", list: ["about", "skills", "projects", "contact"] },
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const past = useRef([]);
  const pastIdx = useRef(0);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history, expanded]);

  const buildOutput = (cmd, args) => {
    switch (cmd) {
      case "help":
        return [
          { t: "muted", v: "Available commands (click or type):" },
          ...HELP.map(([c, d]) => ({ t: "cmd", c, d })),
          { t: "gap" },
          { t: "muted", v: "Tip: Tab completes, arrow keys browse history." },
        ];

      case "about": {
        const edu = ACADEMICS?.[0];
        const job = EXPERIENCE?.[0];
        return [
          { t: "head", v: `${PERSONAL_INFO.name}` },
          { t: "muted", v: "-".repeat(Math.max(8, PERSONAL_INFO.name.length)) },
          { t: "kv", k: "Role", v: PERSONAL_INFO.roles.join(", ") },
          { t: "kv", k: "Location", v: PERSONAL_INFO.location },
          { t: "kv", k: "Email", v: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
          ...(edu ? [{ t: "kv", k: "Education", v: edu.degree }] : []),
          ...(job ? [{ t: "kv", k: "Experience", v: `${job.role}, ${job.company}` }] : []),
          { t: "kv", k: "Stack", v: STACK.map((s) => s.name).join(", ") },
          { t: "gap" },
          { t: "head", v: "Highlights" },
          ...(STATISTICS || []).map((s) => ({ t: "kv", k: s.label, v: s.value })),
          { t: "gap" },
          { t: "head", v: "Core strengths" },
          ...(CORE_STRENGTHS || []).map((s) => ({ t: "text", v: `> ${s.title}` })),
          { t: "gap" },
          { t: "cmds", list: ["skills", "projects", "timeline"] },
        ];
      }

      case "skills":
        return [
          ...SKILL_CATEGORIES.flatMap((g, i) => [
            ...(i ? [{ t: "gap" }] : []),
            { t: "head", v: g.category ?? g.title ?? g.name },
            ...g.skills.map((s) => ({ t: "bar", label: s.name, value: s.progress ?? 75 })),
          ]),
        ];

      case "projects":
        return [
          { t: "muted", v: "Click a name to open the live demo. Or run: open <number>" },
          { t: "gap" },
          ...PROJECTS.map((p, i) => ({
            t: "proj",
            n: i + 1,
            name: p.name,
            stack: (p.techStack || []).slice(0, 4).join(" / "),
            demo: p.demo,
            github: p.github,
          })),
        ];

      case "open": {
        const n = parseInt(args[0], 10);
        const p = PROJECTS[n - 1];
        if (!p) return [{ t: "text", v: "Usage: open <project number>. Run projects to see the list." }];
        window.open(p.demo, "_blank", "noopener,noreferrer");
        return [{ t: "text", v: `Opening ${p.name}...` }];
      }

      case "experience":
        return EXPERIENCE.flatMap((e, i) => [
          ...(i ? [{ t: "gap" }] : []),
          { t: "head", v: `${e.role} @ ${e.company}` },
          { t: "muted", v: e.duration },
          ...(e.achievements ? [{ t: "text", v: `* ${e.achievements}` }] : []),
        ]);

      case "education":
        return ACADEMICS.flatMap((a, i) => [
          ...(i ? [{ t: "gap" }] : []),
          { t: "head", v: a.degree },
          { t: "text", v: a.college },
          { t: "muted", v: [a.university, a.year, a.grade].filter(Boolean).join("  |  ") },
        ]);

      case "timeline":
        return (TIMELINE_ABOUT || []).flatMap((m, i) => [
          ...(i ? [{ t: "gap" }] : []),
          { t: "kv", k: String(m.year), v: m.event },
          ...(m.desc ? [{ t: "kv", k: "", v: m.desc }] : []),
        ]);

      case "contact":
        scrollToSection("#contact");
        return [
          { t: "kv", k: "Email", v: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
          { t: "kv", k: "Phone", v: PERSONAL_INFO.phone },
          { t: "kv", k: "GitHub", v: "open profile", href: SOCIAL_LINKS.github },
          { t: "kv", k: "LinkedIn", v: "open profile", href: SOCIAL_LINKS.linkedin },
          { t: "gap" },
          { t: "muted", v: "Scrolling to the contact form..." },
        ];

      case "resume":
        window.open(PERSONAL_INFO.resumeUrl, "_blank", "noopener,noreferrer");
        return [{ t: "text", v: "Opening resume in a new tab..." }];

      case "github":
        window.open(SOCIAL_LINKS.github, "_blank", "noopener,noreferrer");
        return [{ t: "text", v: "Opening GitHub..." }];

      case "linkedin":
        window.open(SOCIAL_LINKS.linkedin, "_blank", "noopener,noreferrer");
        return [{ t: "text", v: "Opening LinkedIn..." }];

      case "theme": {
        const next = theme === "dark" ? "light" : "dark";
        toggleTheme();
        return [{ t: "text", v: `Switched to ${next} mode.` }];
      }

      case "whoami":
        return [{ t: "text", v: "guest. Welcome in." }];

      case "ls":
        return [{ t: "cmds", list: COMMANDS.filter((c) => c !== "clear") }];

      case "sudo":
        scrollToSection("#contact");
        return [
          { t: "muted", v: "[sudo] password for guest: ********" },
          { t: "text", v: "Permission granted. Taking you to the contact section..." },
        ];

      default: {
        const guess = COMMANDS.find((c) => c.startsWith(cmd.slice(0, 2)));
        return [
          { t: "text", v: `command not found: ${cmd}` },
          ...(guess ? [{ t: "cmds", list: [guess] }] : [{ t: "muted", v: "Type help to see what works." }]),
        ];
      }
    }
  };

  const run = (raw) => {
    const text = raw.trim();
    if (!text) return;
    const [cmd, ...args] = text.toLowerCase().split(/\s+/);

    past.current.push(text);
    pastIdx.current = past.current.length;

    if (cmd === "clear") return setHistory([]);
    setHistory((h) => [...h, { cmd: text, out: buildOutput(cmd, args) }]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    run(input);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!past.current.length) return;
      pastIdx.current = Math.max(0, pastIdx.current - 1);
      setInput(past.current[pastIdx.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      pastIdx.current = Math.min(past.current.length, pastIdx.current + 1);
      setInput(past.current[pastIdx.current] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = input && COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  // Faint inline suggestion shown after what the visitor has typed
  const ghost =
    input && COMMANDS.find((c) => c.startsWith(input.toLowerCase()) && c !== input.toLowerCase());

  const nameParts = PERSONAL_INFO.name.split(" ");

  const Prompt = () => (
    <span className="shrink-0">
      <span style={{ color: T.teal }}>guest</span>
      <span style={{ color: T.muted }}>@{initials}</span>{" "}
      <span style={{ color: T.accent }}>❯</span>{" "}
    </span>
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        ref={sectionRef}
        onMouseMove={handleMove}
        className="bg-app c-ink relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden transition-colors duration-300"
      >
        {/* Dot grid */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 40%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 40%, transparent 100%)",
          }}
        />
        {/* Spotlight that follows the cursor */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(480px circle at var(--mx, 75%) var(--my, 30%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 65%)",
          }}
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 items-center"
        >
          {/* ---------- Left: content ---------- */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              variants={item}
              className="bd-line inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-sm font-medium c-muted"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand2 opacity-60 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand2" />
              </span>
              Open to opportunities
            </motion.div>

            <motion.h1
              variants={item}
              className="text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[0.95]"
            >
              <span className="block text-2xl sm:text-3xl font-medium c-muted mb-3 tracking-normal">
                Hi, I&apos;m
              </span>
              {nameParts.map((part, i) => (
                <span key={i} className={`block ${i === nameParts.length - 1 ? "c-brand" : ""}`}>
                  {part}
                </span>
              ))}
            </motion.h1>

            <motion.h2
              variants={item}
              className="text-2xl sm:text-3xl font-semibold h-10 flex items-center"
              aria-label={currentRole}
            >
              <span>{displayedText}</span>
              <span className="cursor-blink ml-1 inline-block w-[3px] h-7 bg-brand" />
            </motion.h2>

            <motion.p variants={item} className="c-muted text-lg leading-relaxed max-w-xl">
              {PERSONAL_INFO.description}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className="bg-brand c-brand-ink group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Contact me
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bd-line c-ink inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:bg-[color:var(--surface)]"
              >
                <Download size={18} />
                Download resume
              </a>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-x-8 gap-y-5 pt-2">
              <div className="flex items-center gap-3">
                {[
                  { href: SOCIAL_LINKS.github, label: "GitHub profile", Icon: FaGithub },
                  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn profile", Icon: FaLinkedin },
                  { href: SOCIAL_LINKS.email, label: "Send an email", Icon: Mail },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="bd-line c-muted rounded-full border p-3 transition hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>

              <ul className="flex items-center gap-4 c-muted">
                {STACK.map(({ name, Icon }) => (
                  <li key={name} title={name} className="transition hover:text-[color:var(--ink)]">
                    <Icon size={22} aria-label={name} />
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ---------- Right: interactive terminal ---------- */}
          <motion.div variants={item} className="lg:col-span-5">
            <div
              onFocusCapture={() => setFocused(true)}
              onBlurCapture={() => setFocused(false)}
              className="overflow-hidden rounded-2xl border transition-shadow duration-300"
              style={{
                background: T.bg,
                borderColor: focused ? "#FFB23F66" : T.line,
                boxShadow: focused
                  ? "0 30px 70px -20px rgba(255,178,63,0.28)"
                  : "0 25px 60px -20px rgba(0,0,0,0.45)",
              }}
            >
              {/* Title bar: the three dots actually work */}
              <div
                className="flex items-center justify-between border-b px-4 py-3"
                style={{ borderColor: T.line, background: T.bar }}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Clear terminal"
                    title="Clear"
                    onClick={() => setHistory([])}
                    className="h-3 w-3 rounded-full transition hover:brightness-125"
                    style={{ background: "#FF5F57" }}
                  />
                  <button
                    type="button"
                    aria-label={minimized ? "Restore terminal" : "Minimize terminal"}
                    title={minimized ? "Restore" : "Minimize"}
                    onClick={() => setMinimized((m) => !m)}
                    className="h-3 w-3 rounded-full transition hover:brightness-125"
                    style={{ background: "#FEBC2E" }}
                  />
                  <button
                    type="button"
                    aria-label={expanded ? "Shrink terminal" : "Expand terminal"}
                    title={expanded ? "Shrink" : "Expand"}
                    onClick={() => {
                      setExpanded((x) => !x);
                      setMinimized(false);
                    }}
                    className="h-3 w-3 rounded-full transition hover:brightness-125"
                    style={{ background: "#28C840" }}
                  />
                </div>
                <span className="font-term text-xs" style={{ color: T.muted }}>
                  ~/portfolio : zsh
                </span>
                <span className="font-term flex items-center gap-1.5 text-xs" style={{ color: T.teal }}>
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: T.teal }} />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: T.teal }} />
                  </span>
                  live
                </span>
              </div>

              <motion.div
                initial={false}
                animate={{ height: minimized ? 0 : "auto", opacity: minimized ? 0 : 1 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div
                  ref={bodyRef}
                  onClick={() => {
                    if (!window.getSelection()?.toString()) inputRef.current?.focus();
                  }}
                  className={`font-term overflow-y-auto px-4 py-3 text-[13px] leading-6 transition-[height] duration-300 ${
                    expanded ? "h-[30rem]" : "h-80"
                  }`}
                  style={{ color: T.text }}
                >
                  {history.map((h, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex flex-wrap">
                        <Prompt />
                        <span style={{ color: "#fff" }}>{h.cmd}</span>
                      </div>
                      {h.out.map((l, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: Math.min(j, 14) * 0.03, duration: 0.2 }}
                        >
                          <OutLine l={l} run={run} />
                        </motion.div>
                      ))}
                    </div>
                  ))}

                  <form onSubmit={onSubmit} className="flex items-center">
                    <Prompt />
                    <div className="relative flex-1">
                      {ghost && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 whitespace-pre"
                          style={{ color: T.muted, opacity: 0.45 }}
                        >
                          <span className="invisible">{input}</span>
                          {ghost.slice(input.length)}
                        </span>
                      )}
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={onKeyDown}
                        aria-label="Terminal command"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        className="relative w-full bg-transparent outline-none"
                        style={{ color: "#fff", caretColor: T.accent }}
                      />
                    </div>
                  </form>
                </div>

                {/* Quick commands + key hints */}
                <div className="border-t" style={{ borderColor: T.line, background: T.bar }}>
                  <div
                    className="flex gap-2 overflow-x-auto px-4 py-3"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {COMMANDS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          run(c);
                        }}
                        className="font-term shrink-0 rounded-md px-2.5 py-1 text-xs transition hover:-translate-y-0.5 hover:brightness-125"
                        style={{ background: "#16282A", color: T.text }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <p
                    className="font-term hidden px-4 pb-2.5 text-[11px] sm:block"
                    style={{ color: T.muted }}
                  >
                    Tab to complete  |  Up / Down for history  |  Ctrl+L to clear
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}