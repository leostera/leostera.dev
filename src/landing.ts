import { sdlcDiagram } from './diagram.ts';
import { projects, stages, type Project, type StageId } from './projects.ts';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** The project a `{name}` in prose refers to; throws for an unknown name. */
export function projectNamed(name: string): Project {
  const p = projects.find((p) => p.name === name);
  if (!p) throw new Error(`no project named ${name}`);
  return p;
}

const linked = (body: string) =>
  escape(body).replace(/\{([^}]+)\}/g, (_, name: string) => {
    const p = projectNamed(name);
    return `<a class="inline-link" href="${escape(p.url.href)}">${escape(p.name)}</a>`;
  });

const plain = (body: string) => body.replace(/\{([^}]+)\}/g, (_, name: string) => projectNamed(name).name);

/** Opening thesis. */
export const opening = [
  "Hi, I'm Leo 👋 — I work at Cloudflare, and before that Spotify and Klarna. I build tools to make us a thousand times more productive, with better code and more correct, faster systems.",
  "Software engineering is no longer typing every line by hand. It's designing and supervising systems of agents that produce software. Once you see the lifecycle as a system, the real bottlenecks aren't the models — they're the feedback loops around them.",
] as const;

/** Manifesto chapters walking through each job in the SDLC. */
export const sections: readonly { num: string; id: StageId | 'ethos'; heading: string; body: string }[] = [
  {
    num: '01',
    id: 'workspace',
    heading: 'Workspaces must be cheap enough to multiply',
    body: 'Ten agents on one machine means ten times as many checkouts and ten times as many build directories. Disk space stops being an afterthought and becomes a bottleneck for both source trees and build artifacts. {twig} gives every branch a copy-on-write git worktree in milliseconds, and {cargo-gc} keeps Rust ./target directories compact automatically.',
  },
  {
    num: '02',
    id: 'check',
    heading: 'Taste must be executable',
    body: 'Projects span more languages and grow faster than any human can police line by line, so what code quality means — and how we hold the line on it — has to change. {semguard} lets you codify those rules and hammers code into shape at every agent turn. When you step into the editor yourself, {agent mode} puts the agent straight at your cursor in Neovim.',
  },
  {
    num: '03',
    id: 'spec',
    heading: 'Specs, proofs, and traces belong in one loop',
    body: 'As systems get more complex, we need sharper ways to know how they behave. Formal specification is finally cheap enough to use every day, yet drafting a TLA+ spec, turning it into proofs, and generating traces to feed back into tests are still disconnected chores. {spock} collapses them into one fast language wired directly into the development lifecycle.',
  },
  {
    num: '04',
    id: 'coordinate',
    heading: 'Humans should be supervisors, not message proxies',
    body: 'Agents now run across laptops and cloud sandboxes at the same time. If you are copy-pasting context between terminals, you are the bottleneck. {axo} is the workspace for running local and cloud agent sessions from anywhere, and {clank.im} gives them traceable mail — so they talk directly and we supervise.',
  },
  {
    num: '05',
    id: 'ethos',
    heading: 'Supervision trees all the way down',
    body: 'None of this is accidental: it comes straight from what I soaked up in the Erlang ecosystem — actors, message passing, supervision trees, and a love for the actor model that never left. Underneath the stack sit two foundations: {datafox}, a fast streaming datalog engine I use to build tools, and {poneglyph}, a Cloudflare-native graph database I use to build systems.',
  },
];

const principles = ['Free or cheap', 'Stupidly fast', 'Agent-first', 'Cloudflare-native'] as const;

const stageLabel = new Map(stages.map((s) => [s.id, s.label]));

const toolRow = (p: Project) => `
      <li class="tool-row" data-stage="${p.stage}">
        <a class="tool-link" href="${escape(p.url.href)}">
          <span class="tool-icon"><img src="/icons/${escape(p.icon)}" alt="" width="22" height="22" decoding="async"></span>
          <span class="tool-main">
            <span class="tool-name">${escape(p.name)}</span>
            <span class="tool-tagline">${escape(p.tagline)}</span>
          </span>
          <span class="tool-stage">${escape(stageLabel.get(p.stage)!)}</span>
          <span class="tool-host">${escape(p.url.pathname === '/' ? p.url.host : p.url.host + p.url.pathname)}<span class="tool-arrow" aria-hidden="true">↗</span></span>
        </a>
      </li>`;

export const landing = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>How I build with AI — leostera.dev</title>
  <meta name="description" content="${escape(opening.join(' '))}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <nav class="topbar" aria-label="Site">
    <a class="brand" href="/">leostera.dev</a>
    <div class="top-links">
      <a href="#lifecycle">Lifecycle</a>
      <a href="#tools">Tools</a>
      <a href="https://github.com/leostera">GitHub</a>
      <a href="https://leostera.com">Writing</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
  </nav>

  <main>
    <header class="hero prose">
      <p class="kicker">leostera.dev · field notes</p>
      <h1>How I build with AI.</h1>
      <p class="lead">${escape(opening[0])}</p>
      <p>${escape(opening[1])}</p>
      <ul class="principles" aria-label="Design principles">${principles.map((t) => `<li>${escape(t)}</li>`).join('')}</ul>
    </header>

    ${sdlcDiagram}

    <article class="narrative prose" aria-label="How I build with AI">${sections
      .map(
        (s) => `
      <section class="chapter" data-chapter="${s.id}">
        <span class="chapter-num" aria-hidden="true">${s.num}</span>
        <div>
          <h2>${escape(s.heading)}</h2>
          <p>${linked(s.body)}</p>
        </div>
      </section>`,
      )
      .join('')}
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

${opening.join('\n\n')}

Principles: ${principles.join(', ')}.

## The manifesto

${sections.map((s) => `### ${s.num}. ${s.heading}\n\n${plain(s.body)}`).join('\n\n')}

## The stack

${projects.map((p) => `- [${p.name}](${p.url.href}) (${stageLabel.get(p.stage)}): ${p.tagline}`).join('\n')}
`;
