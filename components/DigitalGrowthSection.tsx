'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { growthServices } from '../lib/data';

function ServiceIcon({ id }: { id: string }) {
  if (id === 'seo') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m20 20-3.5-3.5M8 11h6m-3-3v6" />
      </svg>
    );
  }
  if (id === 'optimization') {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7h6v6" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18 6 4.5M12 3 6 7.5M5 13.5l7 4.5 7-4.5" />
    </svg>
  );
}

export function DigitalGrowthSection() {
  return (
    <section id="growth" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading
        title="Digital Growth & Marketing"
        description="Combining technical engineering with SEO, conversion optimization, analytics, and Meta Ads management to help businesses grow online and acquire new customers."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {growthServices.map((service, index) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="card-surface flex flex-col rounded-3xl border border-white/10 p-6 shadow-glow transition duration-300 hover:border-brand-400/40 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-400/25 bg-brand-400/10 text-brand-400">
                <ServiceIcon id={service.id} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-400">
                {service.eyebrow}
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{service.summary}</p>

            <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5">
              {service.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-200">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
