'use client';

import { motion } from 'framer-motion';

interface ContactCardProps {
  label: string;
  value: string;
  href: string;
}

export function ContactCard({ label, value, href }: ContactCardProps) {
  return (
    <motion.a whileHover={{ x: 4 }} href={href} target="_blank" rel="noreferrer" className="card-surface flex items-center justify-between gap-4 rounded-3xl border border-white/10 px-6 py-5 transition duration-300 hover:border-brand-400/40 hover:bg-slate-950/80">
      <span className="text-sm uppercase tracking-[0.24em] text-slate-400">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </motion.a>
  );
}
