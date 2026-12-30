import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="intro">That address doesn&apos;t exist. The projects and résumé are on the <Link href="/">home page</Link>.</p>
      </div>
    </section>
  );
}
