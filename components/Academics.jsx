'use client';

import { ACADEMICS } from "@/lib/data/constants";
import { GraduationCap, BookOpen, Award, MapPin } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

// Map string identifiers from constants to Lucide icons
const IconMap = { GraduationCap, BookOpen, Award };

export default function Academics() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="education"
        className="bg-surface c-ink bd-line border-t py-28 transition-colors duration-300"
      >
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] mb-14"
          >
            Where I studied
          </motion.h2>

          <ol className="bd-line border-t">
            {ACADEMICS.map((item, idx) => {
              const Icon = IconMap[item.icon] || GraduationCap;
              return (
                <li
                  key={idx}
                  className="bd-line group relative grid gap-3 border-b py-7 pl-5 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  {/* Accent bar that grows in on hover */}
                  <span className="bg-brand absolute left-0 top-7 bottom-7 w-0.5 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100" />

                  <div className="flex items-center gap-2.5">
                    <Icon size={18} className="c-brand2 shrink-0" aria-hidden />
                    <span className="c-brand2 text-sm font-bold">{item.year}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold transition-colors group-hover:text-[color:var(--accent)]">
                      {item.degree}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                      <MapPin size={14} className="c-muted shrink-0" aria-hidden />
                      {item.college}
                    </p>
                    <p className="c-muted mt-0.5 text-sm">{item.university}</p>
                  </div>

                  <div className="sm:text-right">
                    <p className="c-muted text-xs">Result</p>
                    <p className="c-brand text-lg font-bold">{item.grade}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}