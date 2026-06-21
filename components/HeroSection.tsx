'use client';

import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow backdrop-blur-xl sm:p-14">
      <div className="absolute inset-0 bg-radial opacity-70" />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-200 shadow-sm">Full Stack Software Engineer</p>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">Ayoub Chamchi</h1>
          <p className="mt-6 max-w-xl text-xl leading-8 text-slate-300">
            Building scalable web applications, e-commerce platforms, enterprise systems, and AI-powered solutions.
          </p>
          <p className="mt-6 text-slate-400">
            Experienced software engineer specializing in Laravel, Angular, TypeScript, Python, FastAPI, Azure Services, Docker, and Identity Management solutions.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              View Projects
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-400/60 hover:text-white">
              Contact Me
            </a>
            <a href="/Ayoub-Chamchi-Resume.pdf" className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-400/60 hover:text-white">
              Download Resume
            </a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75 }} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-500/20 to-transparent" />
          <div className="relative grid gap-6 rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-6">
            <div className="min-h-[22rem] rounded-[1.5rem] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-4 shadow-inner">
              <div className="flex min-h-full flex-col justify-between rounded-[1.25rem] border border-white/5 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_35%),linear-gradient(180deg,rgba(15,23,42,.9),rgba(15,23,42,.98))] p-6">
                <div>
                  <p className="text-sm text-sky-300">Senior Full Stack Engineer</p>
                  <h2 className="mt-4 text-2xl font-semibold text-white">Impact-focused solutions for real businesses</h2>
                </div>
                <div className="space-y-3 text-slate-300">
                  <p>Enterprise apps, e-commerce, cloud-native services, and AI integrations.</p>
                  <p>Production-ready systems built for scale, reliability, and growth.</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300 ring-1 ring-white/10">
                <p className="uppercase tracking-[0.24em] text-slate-500">Location</p>
                <p className="mt-3 font-medium text-white">Morocco</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300 ring-1 ring-white/10">
                <p className="uppercase tracking-[0.24em] text-slate-500">Focus</p>
                <p className="mt-3 font-medium text-white">Web apps, Ecommerce, Cloud, AI</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
