import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/content';
import { Chevron, Shot } from '@/components/Shot';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name}: how I built it`, description: p.line, alternates: { canonical: `/projects/${p.slug}/` } } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug);
  return (
    <article>
      <header className="case-hero">
        <div className="wrap center">
          <Link className="back" href="/#work"><Chevron />All projects</Link>
          <h1>{p.name}</h1>
          <p className="tagline">{p.line}</p>
          <p className="ctas">
            <a className="pill" href={p.live}>Try the demo</a>
            <a className="more" href={p.code}>Code on GitHub<Chevron /></a>
            {p.extra && <a className="more" href={p.extra.href}>{p.extra.label}<Chevron /></a>}
          </p>
        </div>
        <div className="wrap wide">
          <Shot src={p.shot} alt={p.shotAlt} priority />
        </div>
      </header>

      <div className="article">
        <section aria-labelledby="problem">
          <h2 id="problem">The problem</h2>
          <p className="lede">{p.problem}</p>
        </section>
        <section aria-labelledby="how">
          <h2 id="how">How it works</h2>
          <ol className="steps">{p.approach.map((a) => <li key={a}>{a}</li>)}</ol>
        </section>
        <section aria-labelledby="decisions">
          <h2 id="decisions">Decisions and trade-offs</h2>
          <div>
            {p.decisions.map((d) => (
              <div className="decision" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section aria-labelledby="results">
          <h2 id="results">Results</h2>
          <ul className="results">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>
        <section aria-labelledby="next">
          <h2 id="next">What I would do next</h2>
          <p>{p.next}</p>
        </section>
        <section aria-labelledby="built">
          <h2 id="built">Built with</h2>
          <p className="built">{p.stack.join(', ')}</p>
        </section>
      </div>

      <section className="tile grey" aria-labelledby="more">
        <div className="wrap">
          <h2 id="more" className="headline">More projects.</h2>
          <div className="next-projects">
            {others.map((o) => (
              <Link key={o.slug} href={`/projects/${o.slug}/`}>
                <h3>{o.name}<Chevron /></h3>
                <p>{o.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
