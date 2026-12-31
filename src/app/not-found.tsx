import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="tile light hero nf">
      <div className="wrap center">
        <h1>Page not found.</h1>
        <p className="sub">That address doesn&apos;t exist. The projects and résumé are on the <Link href="/">home page</Link>.</p>
      </div>
    </section>
  );
}
