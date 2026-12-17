'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { achievements } from '../lib/data';

export function AchievementsSection() {
  return (
    <section id="achievements" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading title="Achievements" description="Metrics that highlight production delivery, experience, and real user impact." />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-4">
        {achievements.map((item, index) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.08 }} className="card-surface rounded-3xl border border-white/10 p-5 text-center shadow-glow sm:rounded-[2rem] sm:p-8">
            <p className="bg-gradient-to-r from-white via-brand-100 to-brand-400 bg-clip-text text-2xl font-semibold text-transparent sm:text-4xl">{item.value}</p>
            <p className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-slate-400 sm:mt-3 sm:text-xs sm:tracking-[0.22em]">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
