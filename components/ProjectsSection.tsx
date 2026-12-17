'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { projects } from '../lib/data';

const filters = ['All', 'SEO', 'Meta Ads', 'Laravel', 'Angular', 'Next.js', 'TypeScript', 'WordPress', 'WooCommerce'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.technologies.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading title="Featured Projects" description="Premium case studies with business impact, modern UX, and scalable architectures." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="flex flex-wrap gap-2.5 sm:gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${activeFilter === filter ? 'border-brand-400 bg-brand-400/15 text-brand-200' : 'border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'}`}
          >
            {filter}
          </button>
        ))}
      </motion.div>
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
