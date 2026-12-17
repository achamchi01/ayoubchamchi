'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 space-y-8 sm:space-y-10">
      <SectionHeading
        title="About"
        description="Bridging scalable software engineering with SEO, conversion optimization, and data-driven customer acquisition."
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/10 bg-zinc-950/85 p-6 shadow-glow backdrop-blur-xl sm:rounded-[2rem] sm:p-10 lg:p-12"
      >
        <div className="space-y-4 text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">
          <p>
            I am a Full-Stack Software Engineer and Digital Growth Specialist with a proven track record of delivering production-ready applications used by real users and businesses. My engineering work spans enterprise systems, e-commerce platforms, cloud solutions, AI integrations, and secure authentication frameworks.
          </p>
          <p className="text-zinc-300">
            Beyond building scalable software, I help online businesses grow by analyzing and optimizing their websites, strengthening technical and on-page SEO to improve Google search visibility, evaluating performance through Google Analytics 4, and managing ROI-focused Meta Ads campaigns that turn traffic into qualified leads and customers.
          </p>
        </div>

        <div className="mt-6 grid gap-4 border-y border-white/10 py-6 sm:mt-8 sm:grid-cols-3">
          <div className="rounded-2xl bg-zinc-900/70 p-4 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">01 · Engineering</p>
            <p className="mt-2 text-sm font-medium text-white">Full-Stack Software Engineering</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">Enterprise web apps, APIs, cloud architecture, and secure SSO systems.</p>
          </div>
          <div className="rounded-2xl bg-zinc-900/70 p-4 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">02 · Visibility</p>
            <p className="mt-2 text-sm font-medium text-white">SEO &amp; Online Business Optimization</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">Technical SEO, search intent strategy, UX audits, and conversion rate optimization.</p>
          </div>
          <div className="rounded-2xl bg-zinc-900/70 p-4 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">03 · Acquisition</p>
            <p className="mt-2 text-sm font-medium text-white">Digital Marketing &amp; Paid Ads</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">Meta Ads campaigns, GA4 analytics, conversion tracking, and ROAS optimization.</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {[
            'Full Stack Development',
            'Laravel & PHP',
            'Angular & Next.js',
            'TypeScript & Python',
            'FastAPI & REST APIs',
            'Azure & Docker',
            'Keycloak & OAuth2 / OIDC',
            'AI Integrations',
            'Technical & On-Page SEO',
            'Google Analytics 4 (GA4)',
            'Conversion Optimization (CRO)',
            'Meta Ads & ROAS Strategy',
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-zinc-900/70 px-4 py-3 text-xs text-zinc-200 shadow-sm sm:text-sm">
              {item}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
