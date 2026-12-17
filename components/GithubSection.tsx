'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

export function GithubSection() {
  return (
    <section id="github" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading title="GitHub" description="Active repository contributions, featured work, and a consistent engineering rhythm." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card-surface rounded-3xl border border-white/10 p-6 shadow-glow sm:rounded-[2rem] sm:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Profile</p>
          <a
            href="https://github.com/ayoub-chamchi"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block break-all text-xl font-semibold text-white transition hover:text-brand-400 sm:text-2xl"
          >
            github.com/ayoub-chamchi ↗
          </a>
          <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
            Browse featured repositories, contributions to open source, and the latest engineering work aligned to scalable application development.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center justify-between rounded-2xl bg-zinc-900/80 px-4 py-3 ring-1 ring-white/5 sm:block sm:rounded-3xl sm:p-4 sm:text-center">
              <p className="text-xl font-semibold text-white sm:text-2xl">24</p>
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400 sm:mt-1">Contributions</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-zinc-900/80 px-4 py-3 ring-1 ring-white/5 sm:block sm:rounded-3xl sm:p-4 sm:text-center">
              <p className="text-xl font-semibold text-white sm:text-2xl">12</p>
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400 sm:mt-1">Repositories</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-zinc-900/80 px-4 py-3 ring-1 ring-white/5 sm:block sm:rounded-3xl sm:p-4 sm:text-center">
              <p className="text-xl font-semibold text-white sm:text-2xl">Active</p>
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400 sm:mt-1">Rhythm</p>
            </div>
          </div>
        </div>
        <div className="card-surface rounded-3xl border border-white/10 p-6 shadow-glow sm:rounded-[2rem] sm:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Featured repositories</p>
          <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
            {['view-films', 'chedmed-marketplace', 'arsha-perfume-store'].map((repo) => (
              <a key={repo} href={`https://github.com/ayoub-chamchi/${repo}`} target="_blank" rel="noreferrer" className="block rounded-2xl border border-white/5 bg-zinc-900/70 px-5 py-4 transition hover:border-brand-400/50 hover:bg-zinc-950/90 sm:rounded-3xl">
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
