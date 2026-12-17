'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { skills } from '../lib/data';

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading
        title="Skills"
        description="Core engineering stack, cloud infrastructure, and digital growth capabilities."
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="card-surface divide-y divide-white/10 rounded-3xl border border-white/10 px-6 shadow-glow sm:rounded-[2rem] sm:px-10"
      >
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="flex flex-col gap-3 py-5 sm:flex-row sm:items-baseline sm:gap-8 sm:py-6"
          >
            <h3 className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-brand-400 sm:w-52">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(items as string[]).map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand-400/40 hover:text-white sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
