'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { timeline } from '../lib/data';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading title="Experience" description="A professional timeline focused on senior engineering contributions and enterprise delivery." />
      <div className="rounded-3xl border border-white/10 bg-zinc-950/85 p-6 shadow-glow backdrop-blur-xl sm:rounded-[2rem] sm:p-10">
        <div className="space-y-6 sm:space-y-8">
          {timeline.map((item) => (
            <motion.div key={item.company} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid gap-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <div className="rounded-2xl bg-zinc-900/70 p-5 text-sm text-zinc-300 ring-1 ring-white/5 sm:rounded-3xl sm:p-6">
                <p className="font-semibold text-white">{item.year}</p>
                <p className="mt-1.5 text-zinc-400">{item.company}</p>
              </div>
              <div className="space-y-3 rounded-2xl bg-zinc-900/80 p-5 ring-1 ring-white/5 sm:space-y-4 sm:rounded-3xl sm:p-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-brand-400 sm:text-sm">{item.role}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white sm:mt-3 sm:text-xl">{item.company}</h3>
                </div>
                <p className="text-sm leading-6 text-slate-300 sm:text-base">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
