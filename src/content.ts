/**
 * Everything on the site comes from this file. Every fact here is also on the résumé;
 * no phone number is published.
 */
export const site = {
  name: 'Harsh Chaudhary',
  role: 'Senior Software Engineer, full stack',
  url: 'https://harsh-chaudhary.com',
  email: 'harshchaudhary1123@gmail.com',
  github: 'https://github.com/harsh111-bit',
  linkedin: 'https://www.linkedin.com/in/harsh-chaudhary-a6a908195/',
  resume: '/Harsh-Chaudhary-Resume.pdf',
  intro:
    'I build production web apps end to end: React, Next.js and SvelteKit front ends on Node.js and Go services with PostgreSQL. I lead a team of 4–6 web developers at PrashantAdvait Foundation, and I work AI-native with Claude Code and Codex every day.',
};

/** Hero copy. The headline is the thread through every project: software that stays correct under pressure. */
export const hero = {
  headline: 'Built to hold up.',
  tagline:
    'Senior full-stack engineer. I build web apps that stay correct when traffic spikes, permissions change and AI gets it wrong.',
  stack: 'React, Next.js and SvelteKit on Node.js, Go and PostgreSQL.',
};

/** Four results from work, each also on the résumé. */
export const stats: { value: string; label: string }[] = [
  { value: '5M+', label: 'downloads of the Android app I build features for, in Kotlin Multiplatform' },
  { value: '300', label: 'support agents use the CRM; I built the web side of its click-to-call and call logs' },
  { value: '46', label: 'dashboards built by about 10 engineers on my reporting framework' },
  { value: '22 → 1', label: 'median candidate tickets per post after my ranked linking shipped' },
];

/** Products at work. Code is private; the products are public. */
export const products: { name: string; body: string; links?: { label: string; href: string }[]; note?: string }[] = [
  {
    name: 'Acharya Prashant app',
    body: 'Android and shared-logic features in Kotlin Multiplatform for an app with 5M+ downloads: community moderation, profiles and the first timed exam module. 315 merged pull requests.',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=org.acharyaprashant.apbooks' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id1603611866' },
    ],
  },
  {
    name: 'acharyaprashant.org',
    body: 'The self-serve payment QR flow over the Go payments API, with amounts set on the server, and the public feedback form with race-free rate limiting and safe retries.',
    links: [{ label: 'Visit the site', href: 'https://acharyaprashant.org' }],
  },
  {
    name: 'Internal business platform',
    body: 'One of the top contributors since 2022: about 15% of commits and 2,100+ merged pull requests. Top author of the CRM and reporting layers; led the SvelteKit 2 migration.',
    note: 'Private code',
  },
];

export interface Project {
  slug: string;
  name: string;
  /** Short headline for the home-page tile. */
  tagline: string;
  line: string;
  stack: string[];
  live: string;
  code: string;
  extra?: { label: string; href: string };
  shot: string;
  shotAlt: string;
  problem: string;
  approach: string[];
  decisions: { title: string; body: string }[];
  results: string[];
  next: string;
}

export const projects: Project[] = [
  {
    slug: 'triage-desk',
    name: 'Triage Desk',
    tagline: 'AI drafts the reply. Code decides what’s allowed. A person approves.',
    line: 'An AI drafts support replies from read-only lookups. Code decides what is allowed, and a person approves every reply.',
    stack: ['Next.js 15', 'TypeScript', 'zod', 'Claude API', 'Vitest', 'Playwright'],
    live: 'https://triage-desk-ashen.vercel.app',
    code: 'https://github.com/harsh111-bit/triage-desk',
    shot: '/shots/triage-desk',
    shotAlt: 'Triage Desk review screen: the customer email, the steps the AI took, and the draft reply with its guardrail checks',
    problem:
      'Support teams want AI to draft replies, but a model that can promise refunds, leak another customer’s order or follow instructions hidden in an email is a liability. The question is not whether the model is usually right; it is what stops it when it is wrong.',
    approach: [
      'The model classifies the email and asks for lookups. Code runs them, and order lookups only return orders that belong to the sender.',
      'The model drafts a reply and may propose one action, such as a refund or a replacement.',
      'Guardrails written in code check policy windows, amounts, ownership, required escalation, injected instructions, unsupported promises and leaked data.',
      'A person approves, edits or escalates. The checks re-run on every edit, so a person cannot approve a broken reply either.',
    ],
    decisions: [
      {
        title: 'Guardrails in code, not in the prompt',
        body: 'A prompt can ask the model to follow the refund policy; code can make sure it did. Policy limits live in one place that both the prompt and the checks read, so they cannot drift apart.',
      },
      {
        title: 'Least-privilege tools',
        body: 'The safest leak is data the model never received. The order lookup checks ownership before returning anything, so a stranger asking about someone else’s order gets nothing to repeat.',
      },
      {
        title: 'Evals separate from tests',
        body: 'Unit tests cover code paths. Evals cover behaviour: intent, lookups, actions, escalation and wording for every ticket, plus deliberately bad drafts the guardrails must block. Both run in CI.',
      },
      {
        title: 'Replay mode',
        body: 'The demo replays drafts Claude wrote during development, so it costs nothing to run. Lookups, guardrails and evals still run live, and a Claude API adapter switches on when a key is set.',
      },
    ],
    results: [
      '10 tickets, 75 eval assertions passing, including a prompt-injection attempt and a legal threat',
      '5 of 5 deliberately bad drafts blocked by the guardrails',
      '15 unit tests and 6 Playwright tests in CI',
    ],
    next: 'Connect a real inbox, store decisions in a database, and track eval scores over time as prompts and models change.',
  },
  {
    slug: 'claimsense',
    name: 'ClaimSense',
    tagline: 'AI reads the claim. Rules decide what the policy allows. A person approves.',
    line: 'A Python service for insurance claim intake: the model extracts and flags, code checks the policy, and a reviewer makes every decision.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy 2.0', 'Pydantic', 'pytest', 'Claude API'],
    live: 'https://claimsense-two.vercel.app',
    code: 'https://github.com/harsh111-bit/claimsense',
    shot: '/shots/claimsense',
    shotAlt: 'ClaimSense claim screen: extracted fields, policy rule results, retrieved clauses and AI risk flags for a theft claim',
    problem:
      'Insurers want AI to read incoming claims, but a model that misreads a date, invents a policy clause or quietly approves an excluded claim creates real financial and regulatory risk. The useful question is what catches the model when it is wrong.',
    approach: [
      'The model turns free-text claims into structured fields. The output must validate against a Pydantic schema; one retry is allowed, then the claim goes to a person.',
      'BM25 retrieval finds the policy clauses most relevant to the incident.',
      'Plain Python rules check the policy period, the limit, the 48-hour notice, theft FIR timing and required documents.',
      'The model adds risk notes that must cite clauses. A citation guard blocks any note citing a clause that was never retrieved or checked, and a reviewer approves or rejects with a full audit trail.',
    ],
    decisions: [
      {
        title: 'Schema validation with a human fallback',
        body: 'Every model answer is parsed into a Pydantic model. A malformed answer gets one retry; a second failure sends the claim to a person instead of guessing.',
      },
      {
        title: 'Rules decide, the model explains',
        body: 'Coverage limits, dates and document checks are deterministic code. The model only adds context, so a confident but wrong answer cannot change what the policy allows.',
      },
      {
        title: 'A citation guard against invented clauses',
        body: 'Risk notes may only cite clauses the pipeline retrieved or checked. The demo includes a note citing a clause that does not exist, and it is blocked before the reviewer sees it.',
      },
      {
        title: 'Replay mode and evals',
        body: 'The demo replays prepared model outputs, including deliberately broken ones, so it is free and repeatable. A live adapter calls Claude with forced tool use when a key is set.',
      },
    ],
    results: [
      '8 claims with expected outcomes checked by evals in CI: fields, failed rules, shown and blocked flags, clauses and status',
      'A malformed extraction recovered by the retry, and an invented clause citation blocked by the guard',
      '14 pytest tests, including the human fallback and the API flow',
    ],
    next: 'Add PDF intake, move retrieval to pgvector embeddings on PostgreSQL, and track eval scores over time as prompts and models change.',
  },
  {
    slug: 'permit',
    name: 'Permit',
    tagline: 'Every permission, checked on the server, on every request.',
    line: 'Roles and grantable permissions for a Next.js app, checked on the server for every request, with an audit log.',
    stack: ['Next.js 15', 'Server actions', 'PostgreSQL', 'Drizzle', 'Playwright'],
    live: 'https://permit-demo-pi.vercel.app',
    code: 'https://github.com/harsh111-bit/permit',
    shot: '/shots/permit',
    shotAlt: 'Permit roles screen: a matrix of permissions against Admin, Editor and Viewer roles',
    problem:
      'Many apps hide buttons by role but forget to check on the server, or give admins an implicit override that quietly spreads. I redesigned authorization at work to replace exactly that; Permit is a public version of the idea.',
    approach: [
      'Every protected page and server action calls one function, requirePermission, which reads the role’s grants fresh from the database.',
      'An Admin grants or revokes permissions on a matrix; the change applies on the next click for everyone, with no redeploy or new sign-in.',
      'Refused attempts are written to the audit log next to successful changes.',
      'Viewers can press “Try anyway” to call a hidden action directly and watch the server refuse it.',
    ],
    decisions: [
      {
        title: 'Explicit grants, no admin override',
        body: 'Admin is simply the role with every box ticked. Untick one and Admin loses it too; a test checks exactly that.',
      },
      {
        title: 'Permissions read per request',
        body: 'One indexed query per request instead of permissions baked into a session or token. In return, a revoke applies immediately.',
      },
      {
        title: 'A race-safe lockout guard',
        body: 'Removing the last role that can manage permissions is refused. Two admins revoking at the same moment are serialised with a PostgreSQL advisory lock; with the lock removed, the test catches the race.',
      },
    ],
    results: [
      '12 unit tests against real PostgreSQL, including the concurrent-revoke race',
      '7 Playwright tests against a production build',
      'Deployed on Vercel with Neon Postgres; one-click demo sign-in, no sign-up',
    ],
    next: 'Per-user overrides and resource ownership (edit only your own documents) behind the same requirePermission boundary.',
  },
  {
    slug: 'safe-limit',
    name: 'safe-limit',
    tagline: 'Exactly 5 of 100 simultaneous requests. No Redis.',
    line: 'An npm package for exact rate limits and idempotency keys on PostgreSQL. No Redis needed.',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Express', 'GitHub Actions'],
    live: 'https://harsh-chaudhary.com/safe-limit/',
    code: 'https://github.com/harsh111-bit/safe-limit',
    extra: { label: 'npm', href: 'https://www.npmjs.com/package/@harsh_chaudhary/safe-limit' },
    shot: '/shots/safe-limit',
    shotAlt: 'safe-limit demo page: 100 simultaneous requests, with a naive limiter letting 97 through and safe-limit letting exactly 5 through',
    problem:
      'Most hand-rolled limiters count requests and then insert a new row. When requests arrive together they all read the same old count and all get in, which is how a feedback form ends up with 97 submissions when the limit was 5.',
    approach: [
      'Each call takes a per-key PostgreSQL advisory lock, counts the sliding window, inserts if there is room and commits.',
      'Idempotency keys answer a retried or double-clicked request from the first attempt without using quota again.',
      'Express middleware adds the standard RateLimit headers and replies 429 with Retry-After.',
    ],
    decisions: [
      {
        title: 'Advisory lock rather than SERIALIZABLE',
        body: 'Serializable isolation also stops the race, but a burst becomes a pile of retry errors. A per-key lock makes callers wait their turn, with no retry code.',
      },
      {
        title: 'Sliding log rather than a fixed counter',
        body: 'A fixed window lets up to twice the limit through at the boundary. The log gives exact windows and weighted cost; a cleanup call keeps it small.',
      },
      {
        title: 'The honest cost',
        body: 'Requests for the same key are served one at a time. A burst of 100 cleared in about 170 ms; very hot keys should sit behind an in-memory limiter.',
      },
    ],
    results: [
      'Exactly 5 of 100 simultaneous requests admitted on every recorded run; a naive limiter admitted 97–100',
      '14 tests against real PostgreSQL on Node 20, 22 and 24',
      'Published to npm with signed provenance from GitHub Actions',
    ],
    next: 'A token-bucket mode for smoother limits, and a benchmark across key counts.',
  },
];

export const experience = [
  {
    role: 'Senior Software Engineer',
    org: 'PrashantAdvait Foundation',
    when: 'Jan 2024 – present',
    earlier: 'Software Engineer, Jun 2022 – Jan 2024',
    points: [
      'Lead a team of 4–6 web developers and hired four; reviewed about 6,000 pull requests from 50+ developers.',
      'Shipped a public feedback form and its staff review console in one day, with race-free rate limiting, safe retries and a full history with undo.',
      'Built post-to-ticket linking from a study of 18,132 past tickets; ranked suggestions cut the median candidates per post from 22 to 1.',
      'Built the self-serve payment QR flow over the Go payments API, removing a manual staff step, with amounts set on the server.',
      'Created a config-driven reporting framework that about 10 engineers used to build 46 dashboards, and a call-quality pipeline whose dashboard loads in under 2 seconds.',
      'Redesigned authorization across 10 apps and 4 shared packages, replacing an implicit admin override with explicit, grantable permissions.',
      'Built the Go seat-reservation endpoints behind event entry, handling up to 500 people per request.',
      'Built an AI support-triage tool that drafts replies from team templates and read-only account data, with a person approving every message.',
    ],
  },
  {
    role: 'Web Developer Intern',
    org: 'DevsLane',
    when: 'Jul 2020 – Apr 2022',
    points: ['Built React front-end modules and API integrations for hospital and e-learning platforms.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'Kotlin', 'SQL'] },
  { group: 'Front end', items: ['React', 'Next.js (App Router, server actions)', 'Svelte and SvelteKit', 'Redux', 'Tailwind CSS'] },
  { group: 'Back end and data', items: ['Node.js', 'Go', 'REST APIs', 'PostgreSQL', 'ClickHouse', 'Drizzle ORM', 'OAuth and JWT', 'RBAC'] },
  { group: 'AI and tooling', items: ['Claude Code', 'Codex', 'LLM APIs', 'Evals and guardrails', 'GitHub Actions', 'Playwright', 'Kotlin Multiplatform'] },
];

export const education = 'B.Tech, Information Technology, ABES Engineering College, 2022 (CGPA 8.8/10)';
