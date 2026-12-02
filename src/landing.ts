import { sdlcDiagram } from './diagram.ts';
import { projects, stages, type Project, type StageId } from './projects.ts';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** The project a name refers to; throws for an unknown name. */
export function projectNamed(name: string): Project {
  const p = projects.find((p) => p.name === name);
  if (!p) throw new Error(`no project named ${name}`);
  return p;
}

export const thesis = 'Above everything else, humans still need to understand.';

export const opening =
  "When humans lose understanding, we stop making good decisions. Situational awareness has to be rooted in understanding. Software engineering is turning into designing and supervising systems of agents — and everything I build exists to help me understand what is happening across those systems.";

export const byline = "Hi, I'm Leo 👋 — Cloudflare, previously Spotify and Klarna.";

export const beliefs: readonly { num: string; title: string; detail: string }[] = [
  {
    num: '01',
    title: 'Never redo work that has been done',
    detail: "Do it once, do it well — and if you can't, do it fast.",
  },
  {
    num: '02',
    title: 'Determinism and controlled chaos',
    detail: 'Let agents move fast and in parallel, wrapped in deterministic boundaries.',
  },
  {
    num: '03',
    title: 'Reproducibility',
    detail: "If you can't reproduce a workspace, a build, or a failure trace, you don't understand it.",
  },
  {
    num: '04',
    title: 'Formal methods',
    detail: 'Specs, proofs, and trace generation belong in the everyday feedback loop.',
  },
  {
    num: '05',
    title: 'Supervision',
    detail: 'Actors, message passing, and supervision trees — humans steer instead of proxying messages.',
  },
  {
    num: '06',
    title: 'Interpretability',
    detail: 'Every lint, trace, and agent conversation should stay legible to a human.',
  },
];

export type Principle = {
  roman: string;
  num: string;
  id: StageId | 'ethos';
  /** The "X" in "X over Y". */
  prefer: string;
  /** The "Y" in "X over Y". */
  over: string;
  /** The belief stated cleanly on its own. */
  body: string;
  /** Tools built to prove this principle in practice. */
  proof: readonly string[];
};

export const principles: readonly Principle[] = [
  {
    roman: 'I',
    num: '01',
    id: 'workspace',
    prefer: 'Disposable workspaces',
    over: 'precious checkouts',
    body: 'Ten agents on one machine means ten times as many checkouts and build directories. Never redo copies or rebuilds that have already been done: copy-on-write worktrees spin up in milliseconds, and build caches stay reproducible and self-compacting without eating the disk.',
    proof: ['twig', 'cargo-gc'],
  },
  {
    roman: 'II',
    num: '02',
    id: 'check',
    prefer: 'Executable taste',
    over: 'style guides',
    body: 'Projects span more languages and grow faster than any human can police line by line. Codify what good code means once and enforce it deterministically at every agent turn — and when you step into the editor to understand or steer directly, keep the agent right at your cursor.',
    proof: ['semguard', 'agent mode'],
  },
  {
    roman: 'III',
    num: '03',
    id: 'spec',
    prefer: 'Closed formal loops',
    over: 'isolated verification',
    body: 'As systems get more complex, intuition stops scaling and understanding gets harder to hold onto. Formal specification is finally cheap enough to use every day, yet drafting a TLA+ spec, turning it into proofs, and turning traces into reproducible tests are still disconnected steps. Pull them into one fast loop.',
    proof: ['spock'],
  },
  {
    roman: 'IV',
    num: '04',
    id: 'coordinate',
    prefer: 'Supervision',
    over: 'message proxying',
    body: 'Agents now run across laptops and cloud sandboxes at the same time. Situational awareness breaks the moment humans become copy-paste proxies between terminals. Give local and cloud agents a shared workspace and traceable mail so they coordinate directly and every thread stays interpretable.',
    proof: ['axo', 'clank.im'],
  },
  {
    roman: 'V',
    num: '05',
    id: 'ethos',
    prefer: 'Supervision trees and real substrates',
    over: 'fragile glue',
    body: 'All of this comes back to the Erlang ethos I soaked up for years: actors, message passing, supervision trees, and controlled chaos inside clear boundaries. Underneath the stack sit two foundations: a fast streaming datalog engine I use to build tools, and a Cloudflare-native graph database I use to build systems.',
    proof: ['datafox', 'poneglyph'],
  },
];

const constraints = ['Free or cheap', 'Stupidly fast', 'Agent-first', 'Cloudflare-native'] as const;
const signoff =
  "Everything here is built to be free or cheap, stupidly fast, agent-first, and Cloudflare-native — rooted in work I've done before, all aimed at keeping humans in understanding and control.";

const stageLabel = new Map(stages.map((s) => [s.id, s.label]));

const displayUrl = (u: URL) => (u.pathname === '/' ? u.host : `${u.host}${u.pathname}`);

const proofPill = (name: string) => {
  const p = projectNamed(name);
  return `<a class="tool-pill" href="${escape(p.url.href)}"><img src="/icons/${escape(p.icon)}" alt="" width="16" height="16"><span>${escape(p.name)}</span><span class="pill-arrow" aria-hidden="true">↗</span></a>`;
};

const toolRow = (p: Project) => `
      <li class="tool-row" data-stage="${p.stage}">
        <a class="tool-link" href="${escape(p.url.href)}">
          <span class="tool-icon"><img src="/icons/${escape(p.icon)}" alt="" width="22" height="22" decoding="async"></span>
          <span class="tool-main">
            <span class="tool-name">${escape(p.name)}</span>
            <span class="tool-tagline">${escape(p.tagline)}</span>
          </span>
          <span class="tool-stage">${escape(stageLabel.get(p.stage)!)}</span>
          <span class="tool-host">${escape(displayUrl(p.url))}<span class="tool-arrow" aria-hidden="true">↗</span></span>
        </a>
      </li>`;

export const landing = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>How I build with AI — leostera.dev</title>
  <meta name="description" content="${escape(`${thesis} ${opening}`)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <nav class="topbar" aria-label="Site">
    <a class="brand" href="/">leostera.dev</a>
    <div class="top-links">
      <a href="#beliefs">Beliefs</a>
      <a href="#lifecycle">Lifecycle</a>
      <a href="#principles">Principles</a>
      <a href="#tools">Stack</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
  </nav>

  <main>
    <header class="hero prose">
      <p class="kicker">Manifesto · leostera.dev</p>
      <h1>How I build with AI.</h1>
      <p class="thesis">${escape(thesis)}</p>
      <p>${escape(opening)}</p>
      <p class="byline">${escape(byline)}</p>
      <ul class="principles" aria-label="Engineering constraints">${constraints.map((t) => `<li>${escape(t)}</li>`).join('')}</ul>
    </header>

    <section class="tenets" id="beliefs" aria-labelledby="beliefs-heading">
      <div class="section-meta">
        <h2 id="beliefs-heading">What I believe</h2>
        <span class="meta-code">SITUATIONAL AWARENESS ROOTED IN UNDERSTANDING</span>
      </div>
      <ol class="tenet-list">${beliefs
        .map(
          (b) => `
        <li class="belief-row">
          <span class="tenet-num">${b.num}</span>
          <span class="tenet-claim"><strong>${escape(b.title)}</strong></span>
          <span class="tenet-summary">${escape(b.detail)}</span>
        </li>`,
        )
        .join('')}
      </ol>
    </section>

    ${sdlcDiagram}

    <article class="narrative prose" id="principles" aria-label="Manifesto principles">${principles
      .map(
        (p) => `
      <section class="chapter" id="p-${p.num}" data-chapter="${p.id}">
        <span class="chapter-num" aria-hidden="true">${p.roman}.</span>
        <div class="chapter-body">
          <h2>${escape(p.prefer)} <span class="chapter-over">over ${escape(p.over)}</span></h2>
          <p>${escape(p.body)}</p>
          <div class="chapter-proof">
            <span class="proof-label">In practice</span>
            <div class="detail-links">${p.proof.map(proofPill).join('')}</div>
          </div>
        </div>
      </section>`,
      )
      .join('')}

      <aside class="signoff">
        <p>${escape(signoff)}</p>
        <p class="sig">— Leo 👋</p>
      </aside>
    </article>

    <section class="index" id="tools" aria-labelledby="tools-heading">
      <div class="index-head">
        <h2 id="tools-heading">The stack</h2>
        <span class="index-count">${projects.length} projects</span>
      </div>
      <ul class="tool-list">${projects.map(toolRow).join('')}
      </ul>
    </section>
  </main>

  <footer class="foot">
    <span>Leandro Ostera</span>
    <div class="foot-links">
      <a href="https://github.com/leostera/leostera.dev">Source</a>
      <a href="https://github.com/leostera">github.com/leostera</a>
      <a href="https://leostera.com">leostera.com</a>
    </div>
  </footer>
</body>
</html>
`;

export const llms = `# How I build with AI — leostera.dev

${thesis}

${opening}

${byline}
Constraints: ${constraints.join(', ')}.

## What I believe

${beliefs.map((b) => `${b.num}. ${b.title} — ${b.detail}`).join('\n')}

## In the lifecycle

${principles
  .map(
    (p) =>
      `### ${p.roman}. ${p.prefer} over ${p.over}\n\n${p.body}\n\nIn practice: ${p.proof
        .map((n) => {
          const proj = projectNamed(n);
          return `[${proj.name}](${proj.url.href})`;
        })
        .join(', ')}`,
  )
  .join('\n\n')}

${signoff} — Leo

## The stack

${projects.map((p) => `- [${p.name}](${p.url.href}) (${stageLabel.get(p.stage)}): ${p.tagline}`).join('\n')}
`;
