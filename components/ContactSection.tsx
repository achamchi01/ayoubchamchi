'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ContactCard } from './ContactCard';
import { SectionHeading } from './SectionHeading';
import { socialLinks } from '../lib/data';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, _gotcha: gotcha }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback('Message sent! Thanks for reaching out — I will get back to you soon.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please check your connection and try again.');
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 space-y-8 pb-8 sm:space-y-10 sm:pb-12">
      <SectionHeading title="Contact" description="Let’s discuss how to build, optimize, and grow your online business." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="card-surface rounded-3xl border border-white/10 p-6 shadow-glow sm:rounded-[2rem] sm:p-8"
        >
          <p className="text-lg font-semibold text-white">Ready to boost your business online?</p>
          <p className="mt-3 text-sm leading-6 text-zinc-300 sm:mt-4 sm:text-base">
            Whether you need a high-performing website, stronger Google visibility through SEO, or Meta Ads campaigns that bring in real customers, let’s talk about how we can grow your business.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8">
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="_gotcha"
              value={gotcha}
              onChange={(e) => setGotcha(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label htmlFor="contact-name" className="sr-only">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-zinc-900/80 px-5 py-3.5 text-sm text-zinc-100 outline-none transition focus:border-brand-400 sm:rounded-3xl sm:py-4 sm:text-base"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">Your email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-2xl border border-white/10 bg-zinc-900/80 px-5 py-3.5 text-sm text-zinc-100 outline-none transition focus:border-brand-400 sm:rounded-3xl sm:py-4 sm:text-base"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-zinc-900/80 px-5 py-3.5 text-sm text-zinc-100 outline-none transition focus:border-brand-400 sm:rounded-3xl sm:py-4 sm:text-base"
              />
            </div>

            {status === 'success' ? (
              <p role="status" className="rounded-2xl border border-brand-400/30 bg-brand-400/10 px-4 py-3 text-sm text-brand-200">
                {feedback}
              </p>
            ) : null}

            {status === 'error' ? (
              <p role="alert" className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {feedback}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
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
