'use client';

import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  website: string;
  description: string;
  technologies: string[];
  role: string;
  impact: string[];
}

export function ProjectCard({ title, website, description, technologies, role, impact }: ProjectCardProps) {
  return (
    <motion.article whileHover={{ y: -6 }} className="card-surface group relative overflow-hidden rounded-3xl border border-white/10 p-8 shadow-glow transition duration-300 hover:border-brand-400/40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Featured Project</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{title}</h3>
        </div>
        <a href={website} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-300 transition hover:text-white">
          Visit site ↗
        </a>
      </div>
      <p className="mt-6 text-slate-300">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span key={tech} className="rounded-full border border-slate-700/80 bg-slate-950/50 px-3 py-1 text-xs text-slate-300">
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        <p className="text-sm text-slate-400">Role: <span className="text-slate-100">{role}</span></p>
        <div className="grid gap-2 sm:grid-cols-2">
          {impact.map((item) => (
            <p key={item} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-200">{item}</p>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
