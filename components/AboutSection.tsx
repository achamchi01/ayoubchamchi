'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="space-y-10">
      <SectionHeading title="About" description="Crafting production-ready applications with a focus on scalability, security, and business outcomes." />
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <p className="text-lg leading-8 text-slate-200">
          I am a Full Stack Software Engineer with a proven track record of delivering production-ready applications used by real users and businesses. My work spans enterprise systems, e-commerce platforms, cloud solutions, AI integrations, and secure authentication frameworks.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Full Stack Development',
            'Laravel',
            'Angular',
            'TypeScript',
            'JavaScript',
            'Python',
            'FastAPI',
            'Azure Speech Services',
            'Docker',
            'Keycloak',
            'OAuth2 / OpenID Connect',
            'REST APIs',
            'Enterprise Applications',
            'E-commerce Platforms',
            'AI Integrations',
            'Cloud Solutions',
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-white/10 bg-slate-900/70 px-5 py-4 text-sm text-slate-200 shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
