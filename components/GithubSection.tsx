'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

export function GithubSection() {
  return (
    <section id="github" className="space-y-10">
      <SectionHeading title="GitHub" description="Active repository contributions, featured work, and a consistent engineering rhythm." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card-surface rounded-[2rem] border border-white/10 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Profile</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">github.com/ayoub-chamchi</h3>
          <p className="mt-4 text-slate-300">Browse featured repositories, contributions to open source, and the latest engineering work aligned to scalable application development.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-900/80 p-4 text-center ring-1 ring-white/5">
              <p className="text-2xl font-semibold text-white">24</p>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Contributions</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-4 text-center ring-1 ring-white/5">
              <p className="text-2xl font-semibold text-white">12</p>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Repositories</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-4 text-center ring-1 ring-white/5">
              <p className="text-2xl font-semibold text-white">Active</p>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Engineering rhythm</p>
            </div>
          </div>
        </div>
        <div className="card-surface rounded-[2rem] border border-white/10 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Featured repositories</p>
          <div className="mt-6 space-y-4">
            {['view-films', 'chedmed-marketplace', 'arsha-perfume-store'].map((repo) => (
              <a key={repo} href={`https://github.com/ayoub-chamchi/${repo}`} target="_blank" rel="noreferrer" className="block rounded-3xl border border-white/5 bg-slate-900/70 px-5 py-4 transition hover:border-brand-400/40 hover:bg-slate-950/90">
                <p className="font-semibold text-white">{repo}</p>
                <p className="mt-1 text-sm text-slate-400">Modern web app with performance-focused implementation.</p>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
