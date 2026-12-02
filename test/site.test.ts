import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '../src/projects.ts';
import { handle } from '../src/worker.ts';
import { bottlenecks, projectNamed, roots } from '../src/landing.ts';

const get = (path: string, method = 'GET') => handle(new Request(`https://leostera.dev${path}`, { method }));

describe('leostera.dev', () => {
  test('lists every project with a link to its site', async () => {
    const html = await get('/')!.text();
    for (const p of projects) expect(html).toContain(`href="${p.url.href}"`);
  });

  test('every project icon exists', () => {
    for (const p of projects) expect(existsSync(join(import.meta.dir, '../public/icons', p.icon))).toBe(true);
  });

  test('serves llms.txt as text listing every project', async () => {
    const res = get('/llms.txt')!;
    expect(res.headers.get('content-type')).toStartWith('text/plain');
    const body = await res.text();
    for (const p of projects) expect(body).toContain(p.url.href);
  });

  test('the page has a strict CSP', () => {
    expect(get('/')!.headers.get('content-security-policy')).toContain("default-src 'none'");
  });

  test('HEAD has no body, other methods are refused', async () => {
    expect(await get('/', 'HEAD')!.text()).toBe('');
    expect(get('/', 'POST')!.status).toBe(405);
  });

  test('other paths fall through to static assets', () => {
    expect(get('/site.css')).toBeNull();
  });
});

describe('card styles', () => {
  test('give every card a tint and entrance order', async () => {
    const res = get('/cards.css')!;
    expect(res.headers.get('content-type')).toStartWith('text/css');
    const css = await res.text();
    projects.forEach((p, i) => expect(css).toContain(`--i:${i};--tint:${p.tint}`));
  });

  test('every card on the page has the id its style targets', async () => {
    const [html, css] = await Promise.all([get('/')!.text(), get('/cards.css')!.text()]);
    for (const [, id] of css.matchAll(/#([a-z0-9-]+)\{/g)) expect(html).toContain(`id="${id}"`);
  });
});

describe('narrative', () => {
  test('every project it names exists and is linked', async () => {
    const html = await get('/')!.text();
    for (const body of [...bottlenecks.map((b) => b.body), roots])
      for (const [, name] of body.matchAll(/\{([^}]+)\}/g)) {
        const p = projectNamed(name!);
        expect(html).toContain(`<a href="${p.url.href}">${p.name}</a>`);
      }
  });

  test('llms.txt has no unresolved project placeholders', async () => {
    expect(await get('/llms.txt')!.text()).not.toMatch(/\{[^}]+\}/);
  });
});
