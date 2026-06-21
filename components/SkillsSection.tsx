'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { skills } from '../lib/data';

export function SkillsSection() {
  return (
    <section id="skills" className="space-y-10">
      <SectionHeading title="Skills" description="Core technologies and tools used to design scalable software systems and delightful digital experiences." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(skills).map(([category, items]) => (
          <motion.div key={category} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.05 }} className="card-surface rounded-[2rem] border border-white/10 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{category}</p>
            <div className="mt-6 grid gap-3">
              {(items as string[]).map((item) => (
                <span key={item} className="inline-flex items-center rounded-2xl bg-slate-950/70 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/5">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
