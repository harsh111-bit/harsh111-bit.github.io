import Link from 'next/link';
import { education, experience, ledger, projects, site, skills } from '@/content';
import { CopyEmail } from '@/components/CopyEmail';

function highlight(text: string) {
  // Mark the numbers in each ledger result so the eye lands on what changed.
  const parts = text.split(/(\d[\d,.]*\+?(?: of \d+)?(?:–\d+)?(?: to \d+)?(?:M\+)?)/);
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{site.name}</h1>
          <p className="role">{site.role}</p>
          <p className="intro">{site.intro}</p>
          <p className="links">
            <a href="#projects">See the projects</a>
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </p>
        </div>
      </section>

      <section className="ledger" aria-labelledby="ledger-h">
        <div className="wrap">
          <h2 id="ledger-h">Shipped, and what it changed</h2>
          <table>
            <thead className="sr-only">
              <tr><th scope="col">What</th><th scope="col">Result</th><th scope="col">Where to see it</th></tr>
            </thead>
            <tbody>
              {ledger.map((row) => (
                <tr key={row.what}>
                  <td className="what">{row.what}</td>
                  <td className="result">{highlight(row.result)}</td>
                  <td className="where">{row.where ? <a href={row.where.href}>{row.where.label}</a> : <span className="stack-inline">private code</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-h">
        <div className="wrap">
          <h2 id="projects-h">Public projects you can try</h2>
          {projects.map((p) => (
            <article className="project" key={p.slug}>
              <a className="shot" href={p.live} aria-label={`Open the ${p.name} live demo`}>
                <img src={p.shot} srcSet={`${p.shot.replace('.webp', '-480.webp')} 480w, ${p.shot} 960w`} sizes="(max-width: 860px) 92vw, 520px" alt={p.shotAlt} width={960} height={600} loading="lazy" decoding="async" />
              </a>
              <div>
                <h3>{p.name}</h3>
                <p className="line">{p.line}</p>
                <ul className="stack" aria-label="Built with">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className="acts">
                  <a href={p.live}>Live demo</a>
                  <a href={p.code}>Code</a>
                  {p.extra && <a href={p.extra.href}>{p.extra.label}</a>}
                  <Link href={`/projects/${p.slug}/`}>How I built it</Link>
                </p>
              </div>
            </article>
          ))}

          <h2 style={{ marginTop: 24 }}>At work</h2>
          <ul className="work-list">
            <li>
              <b>Acharya Prashant mobile app</b>
              <span>
                Android and shared-logic features (Kotlin Multiplatform) for an app with 5M+ downloads, including community moderation, profiles and the first timed exam module.{' '}
                <a href="https://play.google.com/store/apps/details?id=org.acharyaprashant.apbooks">Google Play</a>,{' '}
                <a href="https://apps.apple.com/app/id1603611866">App Store</a>
              </span>
            </li>
            <li>
              <b>acharyaprashant.org</b>
              <span>
                Built the self-serve payment QR flow and the public feedback form (Next.js). <a href="https://acharyaprashant.org">Visit the site</a>
              </span>
            </li>
            <li>
              <b>Internal business platform</b>
              <span>One of the top contributors since 2022 (about 15% of commits, 2,100+ merged pull requests); top author of the CRM and reporting layers; led the SvelteKit 2 migration. The code is private.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="experience" aria-labelledby="experience-h">
        <div className="wrap">
          <h2 id="experience-h">Experience</h2>
          {experience.map((j) => (
            <div className="job" key={j.org}>
              <p className="when"><b>{j.org}</b>{j.when}</p>
              <div>
                <h3>{j.role}</h3>
                {j.earlier && <p className="earlier">Earlier: {j.earlier}</p>}
                <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </div>
          ))}
          <div className="skills" style={{ marginTop: 40 }}>
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="edu">{education}</p>
        </div>
      </section>

      <section className="section contact" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 id="contact-h">Contact</h2>
          <p className="big" id="email-text">{site.email}</p>
          <div className="row">
            <CopyEmail email={site.email} />
            <span style={{ color: 'var(--muted)' }}>Open to full-stack roles.</span>
          </div>
          <p className="others">
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <a href={site.resume}>Download résumé (PDF)</a>
          </p>
        </div>
      </section>
    </>
  );
}
