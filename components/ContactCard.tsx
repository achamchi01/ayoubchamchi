'use client';

import { motion } from 'framer-motion';

interface ContactCardProps {
  label: string;
  value: string;
  href: string;
}

export function ContactCard({ label, value, href }: ContactCardProps) {
  const isExternal = href.startsWith('http');

  return (
    <motion.a
      whileHover={{ x: 4 }}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="card-surface flex flex-col items-start justify-between gap-2 rounded-2xl border border-white/10 px-5 py-4 transition duration-300 hover:border-brand-400/50 hover:bg-zinc-950/80 sm:flex-row sm:items-center sm:gap-4 sm:rounded-3xl sm:px-6 sm:py-5"
    >
      <span className="shrink-0 text-xs uppercase tracking-[0.22em] text-slate-400 sm:text-sm">{label}</span>
      <span className="min-w-0 break-all text-sm font-medium text-white sm:text-end" dir="ltr">{value}</span>
    </motion.a>
  );
}
