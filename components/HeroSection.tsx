'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const focusPillars = [
  {
    id: 'engineering',
    label: 'Full-Stack',
    eyebrow: 'Software Engineering',
    title: 'Scalable Web Apps & Platforms',
    summary: 'Production-grade web applications, e-commerce platforms, APIs, and cloud systems built with modern frameworks.',
    highlights: ['Next.js & Angular', 'Laravel & FastAPI', 'Docker & Azure'],
  },
  {
    id: 'seo',
    label: 'SEO & CRO',
    eyebrow: 'Organic Growth',
    title: 'Search Visibility & Conversion',
    summary: 'Technical SEO audits, site speed optimization, and conversion funnel improvements that turn traffic into leads.',
    highlights: ['Technical SEO', 'Google Analytics 4', 'Landing Page CRO'],
  },
  {
    id: 'ads',
    label: 'Meta Ads',
    eyebrow: 'Paid Acquisition',
    title: 'ROI-Focused Meta Campaigns',
    summary: 'Facebook & Instagram ad strategy, audience targeting, conversion tracking, and ROAS optimization for customer growth.',
    highlights: ['Meta Ads Manager', 'Conversion Tracking', 'ROAS & CPA Analysis'],
  },
];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = focusPillars[activeIdx] ?? focusPillars[0];

  return (
    <section className="relative pt-4 sm:pt-8 lg:pt-12">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="inline-flex items-center gap-2.5 rounded-full border border-brand-400/25 bg-brand-400/10 px-3.5 py-1.5 text-xs font-medium text-brand-300">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-400 shadow-[0_0_8px_rgba(59,197,172,0.9)]" />
            Ayoub Chamchi · Full-Stack Engineer &amp; Digital Growth
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            Build fast. Rank higher.{' '}
            <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-200 bg-clip-text text-transparent">
              Grow your business online.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            I combine Full-Stack Software Engineering with SEO, conversion optimization, and performance-driven Meta Ads to help businesses attract and convert more customers.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-400 px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-brand-400/15 transition hover:bg-brand-300"
            >
              Boost Your Business
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-zinc-900/70 px-7 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-brand-400/50 hover:text-white"
            >
              View Projects
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-lg font-semibold text-white">10+</p>
              <p className="text-xs text-zinc-400">Production Projects</p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="text-lg font-semibold text-white">5+ yrs</p>
              <p className="text-xs text-zinc-400">Engineering &amp; Growth</p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="text-lg font-semibold text-white">End-to-End</p>
              <p className="text-xs text-zinc-400">Code · SEO · Meta Ads</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand-400/10 blur-2xl" />
          <div className="card-surface relative overflow-hidden rounded-3xl border border-white/10 p-6 shadow-glow sm:p-7">
            <div className="flex flex-wrap gap-2">
              {focusPillars.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeIdx === idx
                      ? 'bg-brand-400 text-zinc-950'
                      : 'border border-white/10 bg-zinc-900/80 text-zinc-300 hover:border-brand-400/40 hover:text-white'
                  }`}
                >
                  {pillar.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-950/90 p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-400">
                {active.eyebrow}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">{active.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{active.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {active.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-zinc-400">
              <span>Based in Morocco · Worldwide</span>
              <a href="#growth" className="font-semibold text-brand-400 transition hover:text-brand-300">
                Explore services →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
