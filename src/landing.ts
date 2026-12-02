import { projects, type Project } from './projects.ts';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const displayUrl = (u: URL) => (u.pathname === '/' ? u.host : `${u.host}${u.pathname}`);

export const quote =
  "Above everything else, humans still need to understand. When humans lose understanding, we stop making good decisions. Situational awareness needs to be rooted in understanding — everything I build is to help me understand better what's happening.";

const toolRow = (p: Project) => `
      <li class="tool-row">
        <a class="tool-link" href="${escape(p.url.href)}">
          <span class="tool-icon"><img src="/icons/${escape(p.icon)}" alt="" width="22" height="22" decoding="async"></span>
          <span class="tool-main">
            <span class="tool-name">${escape(p.name)}</span>
            <span class="tool-tagline">${escape(p.tagline)}</span>
          </span>
          <span class="tool-host">${escape(displayUrl(p.url))}<span class="tool-arrow" aria-hidden="true">↗</span></span>
        </a>
      </li>`;

export const landing = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>leostera.dev</title>
  <meta name="description" content="${escape(quote)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
</head>
<body>
  <nav class="topbar" aria-label="Site">
    <a class="brand" href="/">leostera.dev</a>
    <div class="top-links">
      <a href="https://github.com/leostera">GitHub</a>
      <a href="https://leostera.com">Writing</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
  </nav>

  <main>
    <header class="hero">
      <blockquote class="quote">
        <p>${escape(quote)}</p>
        <footer>— Leo 👋</footer>
      </blockquote>
    </header>

    <section class="index" aria-labelledby="tools-heading">
      <div class="index-head">
        <h1 id="tools-heading">Tools</h1>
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

> ${quote}
> — Leo

## Tools

${projects.map((p) => `- [${p.name}](${p.url.href}): ${p.tagline}`).join('\n')}
`;
