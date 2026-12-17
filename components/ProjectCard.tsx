'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  website: string;
  ctaLabel?: string;
  image: string;
  imageAlt: string;
  description: string;
  technologies: string[];
  role: string;
  impact: string[];
}

export function ProjectCard({ title, website, ctaLabel, image, imageAlt, description, technologies, role, impact }: ProjectCardProps) {
  const isExternal = website.startsWith('http');

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="card-surface group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 shadow-glow transition duration-300 hover:border-brand-400/40"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-zinc-950">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1280px) 100vw, 50vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-zinc-950/60 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-brand-400/25 bg-brand-400/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-300">
                {role}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">Featured Project</span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold text-white sm:text-2xl">{title}</h3>
          </div>
          <a
            href={website}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-brand-400/50 hover:text-white"
          >
            {ctaLabel ? `${ctaLabel} →` : 'Visit site ↗'}
          </a>
        </div>

        <p className="mt-4 text-sm leading-6 text-zinc-300 sm:text-base">{description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="rounded-lg border border-zinc-800 bg-zinc-950/75 px-2.5 py-1 text-xs text-zinc-300">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Key Impact</p>
          <ul className="mt-3 space-y-2">
            {impact.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
