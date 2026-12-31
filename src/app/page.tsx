import Link from 'next/link';
import { education, experience, hero, products, projects, site, skills, stats } from '@/content';
import { CopyEmail } from '@/components/CopyEmail';
import { Chevron, Shot } from '@/components/Shot';

/** Tile tone for each project, so the page alternates the way a product page does. */
const tones = ['dark', 'grey', 'light'] as const;

export default function Home() {
  return (
    <>
      <section className="tile light hero" aria-labelledby="hero-h">
        <div className="wrap center">
          <p className="kicker">{site.name}</p>
          <h1 id="hero-h">{hero.headline}</h1>
          <p className="tagline">{hero.tagline}</p>
          <p className="ctas">
            <a className="pill" href="#work">See the work</a>
            <a className="more" href={site.resume}>Download résumé<Chevron /></a>
          </p>
          <p className="fine">{hero.stack}</p>
        </div>
      </section>

      <section className="tile grey" aria-labelledby="impact-h">
        <div className="wrap">
          <h2 id="impact-h" className="headline">Shipped at work.</h2>
          <p className="sub">At PrashantAdvait Foundation since 2022, now leading a team of 4–6 web developers.</p>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.value}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" aria-labelledby="work-h">
        <div className="tile light intro">
          <div className="wrap center">
            <h2 id="work-h" className="headline">Three projects you can try.</h2>
            <p className="sub">Each one is live, open source and tested, with a write-up of the decisions behind it.</p>
          </div>
        </div>

        {projects.map((p, i) => (
          <article className={`tile ${tones[i % 3]} project`} key={p.slug} aria-labelledby={`${p.slug}-h`}>
            <div className="wrap center">
              <h3 id={`${p.slug}-h`} className="name">{p.name}</h3>
              <p className="tagline">{p.tagline}</p>
              <p className="ctas">
                <a className="pill" href={p.live}>Try the demo</a>
                <Link className="more" href={`/projects/${p.slug}/`}>How I built it<Chevron /></Link>
                <a className="more" href={p.code}>Code<Chevron /></a>
              </p>
              <p className="fine">{p.stack.join(', ')}</p>
            </div>
            <div className="wrap wide">
              <a href={p.live} className="shot-link" tabIndex={-1} aria-hidden="true">
                <Shot src={p.shot} alt="" />
              </a>
              <p className="sr-only">{p.shotAlt}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="tile grey" aria-labelledby="products-h">
        <div className="wrap">
          <h2 id="products-h" className="headline">Products I work on.</h2>
          <p className="sub">The code is private. The products are public.</p>
          <div className="cards">
            {products.map((pr) => (
              <div className="card" key={pr.name}>
                <h3>{pr.name}</h3>
                <p>{pr.body}</p>
                <p className="card-links">
                  {pr.links?.map((l) => <a className="more" key={l.href} href={l.href}>{l.label}<Chevron /></a>)}
                  {pr.note && <span className="muted">{pr.note}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tile light" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <h2 id="experience-h" className="headline">Experience.</h2>
          <div className="specs">
            {experience.map((j) => (
              <div className="spec" key={j.org}>
                <div className="spec-key">
                  <h3>{j.role}</h3>
                  <p>{j.org}</p>
                  <p className="muted">{j.when}</p>
                  {j.earlier && <p className="muted small">Earlier: {j.earlier}</p>}
                </div>
                <ul className="spec-val">{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            ))}
            {skills.map((s) => (
              <div className="spec" key={s.group}>
                <div className="spec-key"><h3>{s.group}</h3></div>
                <p className="spec-val">{s.items.join(', ')}</p>
              </div>
            ))}
            <div className="spec">
              <div className="spec-key"><h3>Education</h3></div>
              <p className="spec-val">{education}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tile dark contact" id="contact" aria-labelledby="contact-h">
        <div className="wrap center">
          <h2 id="contact-h" className="headline">Let’s talk.</h2>
          <p className="sub">Open to senior full-stack roles.</p>
          <p className="email"><a id="email-text" href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>{site.email}</a></p>
          <p className="ctas">
            <CopyEmail email={site.email} />
            <a className="more" href={site.linkedin}>LinkedIn<Chevron /></a>
            <a className="more" href={site.github}>GitHub<Chevron /></a>
            <a className="more" href={site.resume}>Résumé<Chevron /></a>
          </p>
        </div>
      </section>
    </>
  );
}
