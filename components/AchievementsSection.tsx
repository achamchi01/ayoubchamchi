'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { achievements } from '../lib/data';

export function AchievementsSection() {
  return (
    <section id="achievements" className="space-y-10">
      <SectionHeading title="Achievements" description="Metrics that highlight production delivery, experience, and real user impact." />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((item, index) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.1 }} className="card-surface rounded-[2rem] border border-white/10 p-8 text-center shadow-glow">
            <p className="text-4xl font-semibold text-white">{item.value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
