import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { site } from '@/content';
import '@fontsource-variable/inter';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, senior full-stack engineer`, template: `%s · ${site.name}` },
  description: site.intro,
  openGraph: {
    type: 'website',
    url: site.url,
    title: `${site.name}, senior full-stack engineer`,
    description: 'Senior full-stack engineer. React, Next.js and SvelteKit on Node.js, Go and PostgreSQL. Three live projects with code, tests and write-ups.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}, senior full-stack engineer` }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="nav">
          <div className="wrap">
            <Link href="/" className="wordmark">{site.name}</Link>
            <nav aria-label="Sections">
              <Link href="/#work">Work</Link>
              <Link href="/#experience" className="hide-sm">Experience</Link>
              <Link href="/#contact">Contact</Link>
              <a className="pill small" href={site.resume}>Résumé</a>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>© 2026 {site.name}</span>
            <span>
              Built with Next.js and TypeScript. <a href="https://github.com/harsh111-bit/harsh111-bit.github.io">View source</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
