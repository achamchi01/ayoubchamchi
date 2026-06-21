import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ayoub Chamchi | Full Stack Software Engineer',
  description: 'Premium portfolio of Ayoub Chamchi, showcasing enterprise web applications, e-commerce platforms, cloud solutions, and AI-integrated systems.',
  metadataBase: new URL('https://ayoub-chamchi.dev'),
  openGraph: {
    title: 'Ayoub Chamchi | Full Stack Software Engineer',
    description: 'Premium portfolio of Ayoub Chamchi, showcasing enterprise web applications, e-commerce platforms, cloud solutions, and AI-integrated systems.',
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
