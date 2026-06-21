'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { projects } from '../lib/data';

const filters = ['All', 'Laravel', 'Angular', 'Next.js', 'TypeScript', 'WordPress', 'WooCommerce', 'PHP'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.technologies.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="space-y-10">
      <SectionHeading title="Featured Projects" description="Premium case studies with business impact, modern UX, and scalable architectures." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${activeFilter === filter ? 'border-brand-400 bg-brand-500/15 text-white' : 'border-white/10 text-slate-300 hover:border-white/20 hover:text-white'}`}
          >
            {filter}
          </button>
        ))}
      </motion.div>
      <div className="grid gap-6 xl:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
