import Image from 'next/image';
import { socialLinks } from '../lib/data';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/75">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-400 sm:flex-row sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-white/20">
            <Image src="/images/logo.png" alt="Ayoub Chamchi logo" width={22} height={22} className="h-full w-full object-contain" />
          </span>
          <p>© {new Date().getFullYear()} Ayoub Chamchi. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
