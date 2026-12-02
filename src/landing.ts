import { projects, type Project } from './projects.ts';

/** Why these tools exist. */
const pitch =
  "I build tools to make us a thousand times more productive, and our code and systems a thousand times better, more correct and faster. Each one grows out of work I've done before.";
const traits = ['Free or cheap', 'Stupidly fast', 'Agent-first', 'Cloudflare-native'];

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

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
  <title>leostera.dev: tools for 1000× better software</title>
  <meta name="description" content="${escape(pitch)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  <link rel="stylesheet" href="/cards.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <main>
    <header>
      <p class="kicker"><span class="wave" aria-hidden="true">👋</span> leostera.dev</p>
      <h1>Tools for <span class="x1000">1000×</span> better software.</h1>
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

Tools for 1000x better software, by Leandro Ostera. ${pitch}
Free or cheap, stupidly fast, agent-first, Cloudflare-native.

${projects.map((p) => `- [${p.name}](${p.url.href}): ${p.tagline}`).join('\n')}
`;
