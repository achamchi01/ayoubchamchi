import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ayoub Chamchi | Full-Stack Engineer & Digital Growth Specialist',
  description:
    'Portfolio of Ayoub Chamchi — Full-Stack Software Engineer, SEO Specialist, and Digital Growth & Meta Ads Strategist helping businesses build scalable web apps and acquire customers online.',
  metadataBase: new URL('https://ayoub-chamchi.dev'),
  openGraph: {
    title: 'Ayoub Chamchi | Full-Stack Engineer & Digital Growth Specialist',
    description:
      'Building scalable web applications and helping businesses grow online through SEO, website optimization, data analytics, and performance-driven Meta Ads campaigns.',
    siteName: 'Ayoub Chamchi Portfolio',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
