'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <div className="mb-10 max-w-3xl">
        <p className="section-title text-3xl sm:text-4xl">{title}</p>
        {description ? <p className="mt-4 text-slate-400">{description}</p> : null}
      </div>
    </motion.div>
  );
}
