'use client';

import { motion } from 'framer-motion';
import { ContactCard } from './ContactCard';
import { SectionHeading } from './SectionHeading';
import { socialLinks } from '../lib/data';

export function ContactSection() {
  return (
    <section id="contact" className="space-y-10 pb-10">
      <SectionHeading title="Contact" description="Reach out for collaborations, engineering leadership, or new product initiatives." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="card-surface rounded-[2rem] border border-white/10 p-8 shadow-glow">
          <p className="text-lg font-semibold text-white">Let’s build impactful digital products together.</p>
          <p className="mt-4 text-slate-300">I’m available for senior engineering roles, freelance software development, and technical leadership opportunities.</p>
          <form action="https://formsubmit.co/ayoub@domain.com" method="POST" className="mt-8 space-y-4">
            <input type="hidden" name="_subject" value="Portfolio contact request" />
            <input type="text" name="name" placeholder="Your name" className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-slate-100 outline-none transition focus:border-brand-400" />
            <input type="email" name="email" placeholder="Your email" className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-slate-100 outline-none transition focus:border-brand-400" />
            <textarea name="message" placeholder="Message" rows={5} className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-slate-100 outline-none transition focus:border-brand-400" />
            <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              Send Message
            </button>
          </form>
        </motion.div>
        <div className="space-y-4">
          {socialLinks.map((link) => (
            <ContactCard key={link.label} label={link.label} value={link.value} href={link.href} />
          ))}
        </div>
      </div>
    </section>
  );
}
