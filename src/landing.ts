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

export const thesis = 'I believe in determinism and controlled chaos.';

export const opening =
  "Software engineering is no longer typing code line by line. It is designing and supervising systems of agents that produce it. Agents bring the chaos — fast, parallel, stochastic. Our job is to wrap that chaos in deterministic feedback loops, so we ship a thousand times faster with better code and more correct systems.";

export const byline = "Hi, I'm Leo 👋 — Cloudflare, previously Spotify and Klarna.";

export type Principle = {
  roman: string;
  num: string;
  id: StageId | 'ethos';
  /** The "X" in "X over Y". */
  prefer: string;
  /** The "Y" in "X over Y". */
  over: string;
  /** One-line summary for the top tenets table. */
  summary: string;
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
    summary: 'Parallel branches and build caches multiply without eating the disk.',
    body: 'Ten agents on one machine means ten times as many checkouts and ten times as many build directories. Disk space stops being an afterthought and becomes an architectural constraint. Workspaces should be cheap to spawn in milliseconds, cheap to throw away, and self-compacting.',
    proof: ['twig', 'cargo-gc'],
  },
  {
    roman: 'II',
    num: '02',
    id: 'check',
    prefer: 'Executable taste',
    over: 'style guides',
    summary: 'Quality rules fire deterministically at every agent turn, not in PR review.',
    body: 'Projects span more languages and grow faster than any human can police line by line. Prose guidelines rot the moment agents start shipping. Codify what good code means as fast semantic checks that fire at every turn — and when you do step into the editor yourself, keep the agent right at your cursor.',
    proof: ['semguard', 'agent mode'],
  },
  {
    roman: 'III',
    num: '03',
    id: 'spec',
    prefer: 'Closed formal loops',
    over: 'isolated verification',
    summary: 'Specs, proofs, traces, and tests belong in one cycle.',
    body: 'As systems get more complex, intuition stops scaling. Formal specification is finally cheap enough to use every day, yet drafting a TLA+ spec, turning it into proofs, and feeding traces back into tests are still disconnected chores. Collapse them into one fast language wired directly into the build and test loop.',
    proof: ['spock'],
  },
  {
    roman: 'IV',
    num: '04',
    id: 'coordinate',
    prefer: 'Supervision',
    over: 'message proxying',
    summary: 'Agents coordinate directly in traceable threads; humans steer.',
    body: 'Agents now run across laptops and cloud sandboxes at the same time. If you are copy-pasting status between terminals, you are the bottleneck. Give local and cloud agents a shared workspace and traceable mail so they talk directly while you act as a supervisor.',
    proof: ['axo', 'clank.im'],
  },
  {
    roman: 'V',
    num: '05',
    id: 'ethos',
    prefer: 'Real substrates',
    over: 'fragile glue',
    summary: 'Supervision trees all the way down, built on fast engines and edge databases.',
    body: "None of this is accidental: it comes straight from the Erlang ethos I soaked up for years — actors, message passing, supervision trees, and letting isolated processes fail and recover inside deterministic boundaries. Underneath the stack sit two foundations: a fast streaming datalog engine for building tools, and a Cloudflare-native graph database for building systems.",
    proof: ['datafox', 'poneglyph'],
  },
];

const constraints = ['Free or cheap', 'Stupidly fast', 'Agent-first', 'Cloudflare-native'] as const;
const signoff =
  "Everything here is built to be free or cheap, stupidly fast, agent-first, and Cloudflare-native — rooted in work I've done before.";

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
      <a href="#tenets">Tenets</a>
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

    <section class="tenets" id="tenets" aria-labelledby="tenets-heading">
      <div class="section-meta">
        <h2 id="tenets-heading">The five tenets</h2>
        <span class="meta-code">DETERMINISM × CONTROLLED CHAOS</span>
      </div>
      <ol class="tenet-list">${principles
        .map(
          (p) => `
        <li>
          <a class="tenet-row" href="#p-${p.num}">
            <span class="tenet-num">${p.num}</span>
            <span class="tenet-claim"><strong>${escape(p.prefer)}</strong> <span class="tenet-over">over ${escape(p.over)}</span></span>
            <span class="tenet-summary">${escape(p.summary)}</span>
          </a>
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

## The five tenets

${principles.map((p) => `${p.num}. ${p.prefer} over ${p.over} — ${p.summary}`).join('\n')}

## Principles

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
