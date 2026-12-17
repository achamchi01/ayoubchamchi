'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <div className="mb-8 max-w-3xl sm:mb-10">
        <h2 className="section-title text-2xl text-white sm:text-4xl">{title}</h2>
        {description ? <p className="mt-6 text-sm leading-6 text-slate-400 sm:text-base">{description}</p> : null}
      </div>
    </motion.div>
  );
}
