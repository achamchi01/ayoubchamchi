'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { timeline } from '../lib/data';

export function ExperienceSection() {
  return (
    <section id="experience" className="space-y-10">
      <SectionHeading title="Experience" description="A professional timeline focused on senior engineering contributions and enterprise delivery." />
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow backdrop-blur-xl sm:p-10">
        <div className="space-y-8">
          {timeline.map((item) => (
            <motion.div key={item.company} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid gap-6 sm:grid-cols-[180px_1fr]">
              <div className="rounded-3xl bg-slate-900/70 p-6 text-sm text-slate-300 ring-1 ring-white/5">
                <p className="font-semibold text-white">{item.year}</p>
                <p className="mt-2 text-slate-400">{item.company}</p>
              </div>
              <div className="space-y-4 rounded-3xl bg-slate-900/80 p-6 ring-1 ring-white/5">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">{item.role}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.company}</h3>
                </div>
                <p className="text-slate-300">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
