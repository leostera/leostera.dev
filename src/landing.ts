import { projects, type Project } from './projects.ts';

/** Who I am, in the first lines. */
const intro =
  "I've been writing code for over 25 years. I work at Cloudflare, and before that I worked at Spotify and Klarna.";

/** Why these tools exist. */
const why =
  "I've always been obsessed with tools that make engineers more productive. Now that software engineering is turning into running systems of agents that write the software, I keep running into bottlenecks in how we build it:";

/** A bottleneck in building software with agents, and the tools I built for it. */
type Bottleneck = {
  title: string;
  /** Prose; `{name}` links the project with that name. */
  body: string;
};

export const bottlenecks: readonly Bottleneck[] = [
  {
    title: 'Space',
    body: 'We run ten times more projects on the same machines, so disk fills up with checkouts and build artifacts. {twig} and {cargo-gc} keep both in check.',
  },
  {
    title: 'Code quality',
    body: 'Projects are larger and use more languages than ever, and what good code means is changing. {semguard} lets you define it and holds every agent turn to it.',
  },
  {
    title: 'Understanding systems',
    body: 'Our systems keep getting more complex, and formal specification is getting cheap. {spock} makes it fast and part of the development lifecycle: trace generation at test time, verification and proofs.',
  },
  {
    title: 'Coordination',
    body: 'Many agents now run on many machines at once, including cloud bots. {clank.im} lets them talk to each other in a way humans can trace, so we stop being message proxies and start being supervisors.',
  },
];

/** Where the ethos comes from. Prose; `{name}` links the project with that name. */
export const roots =
  "All of this comes back to what I soaked up in the Erlang ecosystem: actors, message passing, supervision trees, and a love for the actor model that never left. {midgard} brings it to serverless.";

/** What the tools have in common. */
const pitch =
  "These are the tools I built to help me build with agents. Each one grows out of work I've done before.";
const traits = ['Free or cheap', 'Stupidly fast', 'Agent-first', 'Cloudflare-native'];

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
    return `<a href="${escape(p.url.href)}">${escape(p.name)}</a>`;
  });

const plain = (body: string) => body.replace(/\{([^}]+)\}/g, (_, name: string) => projectNamed(name).name);

/** The card's id, also its hook in /cards.css. */
const slug = (p: Project) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const card = (p: Project) => `
      <li class="cell" id="${slug(p)}">
        <a class="tilt" href="${escape(p.url.href)}">
          <span class="card">
            <span class="tile"><img class="icon m-${p.motion}" src="/icons/${escape(p.icon)}" alt="" width="72" height="72" decoding="async"></span>
            <span class="name">${escape(p.name)}</span>
            <span class="tagline">${escape(p.tagline)}</span>
            <span class="host">${escape(p.url.host)}<span class="arrow" aria-hidden="true">→</span></span>
            <span class="glare" aria-hidden="true"></span>
          </span>
        </a>
      </li>`;

export const landing = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Hi, I'm Leo: tools I built to build with agents</title>
  <meta name="description" content="${escape(`${intro} ${pitch}`)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  <link rel="stylesheet" href="/cards.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <main>
    <header>
      <h1>Hi, I'm <span class="name-mark">Leo</span> <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="lede intro">${escape(intro)}</p>
      <p class="lede">${escape(why)}</p>
      <dl class="bottlenecks">${bottlenecks
        .map((b) => `
        <div><dt>${escape(b.title)}</dt><dd>${linked(b.body)}</dd></div>`)
        .join('')}
      </dl>
      <p class="lede">${linked(roots)}</p>
      <p class="lede">${escape(pitch)}</p>
      <ul class="traits">${traits.map((t) => `<li>${escape(t)}</li>`).join('')}</ul>
    </header>
    <ul class="grid">${projects.map(card).join('')}
    </ul>
    <footer>
      <a href="https://github.com/leostera">github.com/leostera</a>
      <a href="https://leostera.com">leostera.com</a>
    </footer>
  </main>
</body>
</html>
`;

/** Per-card tint and entrance delay: the page's CSP allows no inline styles. */
export const cardsCss = projects
  .map((p, i) => `#${slug(p)}{--i:${i};--tint:${p.tint}}`)
  .join('\n');

export const llms = `# leostera.dev

Hi, I'm Leo (Leandro Ostera). ${intro}

${why}

${bottlenecks.map((b) => `- ${b.title}: ${plain(b.body)}`).join('\n')}

${plain(roots)}

${pitch} They are free or cheap, stupidly fast, agent-first and Cloudflare-native.

${projects.map((p) => `- [${p.name}](${p.url.href}): ${p.tagline}`).join('\n')}
`;
