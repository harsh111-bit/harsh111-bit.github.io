import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/content';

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
    <article className="case">
      <div className="wrap">
        <Link className="back" href="/#projects">All projects</Link>
        <h1>{p.name}</h1>
        <p className="line">{p.line}</p>
        <p className="acts">
          <a href={p.live}>Live demo</a>
          <a href={p.code}>Code</a>
          {p.extra && <a href={p.extra.href}>{p.extra.label}</a>}
        </p>
        <a className="shot" href={p.live} style={{ display: 'block' }}>
          <img src={p.shot} srcSet={`${p.shot.replace('.webp', '-480.webp')} 480w, ${p.shot} 960w`} sizes="(max-width: 1080px) 92vw, 1040px" alt={p.shotAlt} width={960} height={600} fetchPriority="high" />
        </a>

        <section className="case-body">
          <h2>The problem</h2>
          <div className="content"><p>{p.problem}</p></div>
        </section>
        <section className="case-body">
          <h2>How it works</h2>
          <div className="content"><ol>{p.approach.map((a) => <li key={a}>{a}</li>)}</ol></div>
        </section>
        <section className="case-body">
          <h2>Decisions and trade-offs</h2>
          <div className="content">
            {p.decisions.map((d) => (
              <div className="decision" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="case-body">
          <h2>Results</h2>
          <div className="content"><ul>{p.results.map((r) => <li key={r}>{r}</li>)}</ul></div>
        </section>
        <section className="case-body">
          <h2>What I would do next</h2>
          <div className="content"><p>{p.next}</p></div>
        </section>
        <section className="case-body">
          <h2>Built with</h2>
          <div className="content"><p className="stack-inline">{p.stack.join(', ')}</p></div>
        </section>
        <section className="case-body">
          <h2>More projects</h2>
          <div className="content">
            <ul>
              {others.map((o) => (
                <li key={o.slug}><Link href={`/projects/${o.slug}/`}>{o.name}</Link>: {o.line}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </article>
  );
}
