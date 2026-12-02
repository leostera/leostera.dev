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

/** Opening authority and worldview. */
export const opening = [
  "I've been writing code for over 25 years. I work at Cloudflare, and before that I worked at Spotify and Klarna. I've always been obsessed with tools that make engineers more productive.",
  'Software engineering is turning into running systems of agents that produce software. Look at it as a system and the bottlenecks jump out: disk space, code quality, formal verification, and coordination between agents.',
] as const;

/** Editorial essays walking through each job in the SDLC. */
export const sections: readonly { id: StageId | 'ethos'; heading: string; body: string }[] = [
  {
    id: 'workspace',
    heading: 'Ten times more projects on the same machine',
    body: 'When agents work in parallel, a single laptop suddenly holds ten times as many checkouts and build directories. Disk space becomes a bottleneck for both source trees and build artifacts. {twig} creates copy-on-write git worktrees in milliseconds, and {cargo-gc} keeps Rust ./target directories compact automatically.',
  },
  {
    id: 'check',
    heading: 'Defining code quality at agent speed',
    body: 'Projects span more languages and grow faster than ever, so maintaining code quality — and being explicit about what good code even means — is changing. {semguard} lets you codify those rules and hammers code into shape at every agent turn. And when you step into the editor yourself, {agent mode} puts the agent right at your cursor in Neovim.',
  },
  {
    id: 'spec',
    heading: 'Specs, proofs, and traces in one loop',
    body: 'As systems get more complex, we need better ways to understand how they behave. Formal specification is finally cheap enough to use every day, but today drafting a TLA+ spec, turning it into proofs, and generating traces to feed back into tests are all disconnected steps. {spock} pulls them into one fast language hooked straight into the development lifecycle.',
  },
  {
    id: 'coordinate',
    heading: 'Supervisors, not message proxies',
    body: 'Many agents now run on many machines at once, including cloud bots. {axo} gives you a workspace to run and supervise local and cloud agent sessions across your machines, and {clank.im} lets them talk to each other in a way humans can trace — so we stop acting as human message proxies and start acting as supervisors.',
  },
  {
    id: 'ethos',
    heading: 'Supervision trees all the way down',
    body: 'All of this traces back to what I soaked up in the Erlang ecosystem: actors, message passing, supervision trees, and a love for the actor model that never left. Underneath the stack sit two foundations: {datafox}, a fast streaming datalog engine I use to build tools, and {poneglyph}, a Cloudflare-native graph database I use to build systems.',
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
  <title>Hi, I'm Leo — tools for building with agents</title>
  <meta name="description" content="${escape(opening.join(' '))}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <nav class="topbar" aria-label="Site">
    <a class="brand" href="/">leostera.dev</a>
    <div class="top-links">
      <a href="#tools">Tools</a>
      <a href="https://github.com/leostera">GitHub</a>
      <a href="https://leostera.com">Writing</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
  </nav>

  <main>
    <header class="hero prose">
      <h1>Hi, I'm Leo <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="lead">${escape(opening[0])}</p>
      <p>${escape(opening[1])}</p>
      <ul class="principles" aria-label="Design principles">${principles.map((t) => `<li>${escape(t)}</li>`).join('')}</ul>
    </header>

    ${sdlcDiagram}

    <article class="narrative prose" aria-label="Why these tools exist">${sections
      .map(
        (s) => `
      <section class="chapter" data-chapter="${s.id}">
        <h2>${escape(s.heading)}</h2>
        <p>${linked(s.body)}</p>
      </section>`,
      )
      .join('')}
    </article>

    <section class="index" id="tools" aria-labelledby="tools-heading">
      <div class="index-head">
        <h2 id="tools-heading">All tools</h2>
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

export const llms = `# leostera.dev

Hi, I'm Leo (Leandro Ostera).

${opening.join('\n\n')}

Principles: ${principles.join(', ')}.

## The lifecycle

${sections.map((s) => `### ${s.heading}\n\n${plain(s.body)}`).join('\n\n')}

## Tools

${projects.map((p) => `- [${p.name}](${p.url.href}) (${stageLabel.get(p.stage)}): ${p.tagline}`).join('\n')}
`;
