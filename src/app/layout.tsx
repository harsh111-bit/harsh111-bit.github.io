import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { site } from '@/content';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, senior full-stack engineer`, template: `%s · ${site.name}` },
  description: site.intro,
  openGraph: {
    type: 'website',
    url: site.url,
    title: `${site.name}, senior full-stack engineer`,
    description: 'React, Next.js and SvelteKit on Node.js, Go and PostgreSQL. Three live projects with code, tests and case studies.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}, senior full-stack engineer` }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1324' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="wordmark">{site.name}</Link>
            <nav aria-label="Sections">
              <Link href="/#projects">Projects</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
            <a className="resume" href={site.resume}>Résumé (PDF)</a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>{site.name}</span>
            <span>
              Built with Next.js and TypeScript. <a href="https://github.com/harsh111-bit/harsh111-bit.github.io">Source</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
