import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projectNamed, sections } from '../src/landing.ts';
import { projects, stages } from '../src/projects.ts';
import { handle } from '../src/worker.ts';

const get = (path: string, method = 'GET') => handle(new Request(`https://leostera.dev${path}`, { method }));

describe('leostera.dev', () => {
  test('lists every project with a link to its site', async () => {
    const html = await get('/')!.text();
    for (const p of projects) expect(html).toContain(`href="${p.url.href}"`);
  });

  test('every project icon exists', () => {
    for (const p of projects) expect(existsSync(join(import.meta.dir, '../public/icons', p.icon))).toBe(true);
  });

  test('every SDLC stage has a diagram node, tab, and detail panel', async () => {
    const html = await get('/')!.text();
    for (const s of stages) {
      expect(html).toContain(`data-stage="${s.id}"`);
      expect(html).toContain(`data-panel="${s.id}"`);
    }
  });

  test('every project named in the narrative exists and is linked', async () => {
    const html = await get('/')!.text();
    for (const s of sections)
      for (const [, name] of s.body.matchAll(/\{([^}]+)\}/g)) {
        const p = projectNamed(name!);
        expect(html).toContain(`href="${p.url.href}">${p.name}</a>`);
      }
  });

  test('serves llms.txt cleanly with every project and no unresolved placeholders', async () => {
    const res = get('/llms.txt')!;
    expect(res.headers.get('content-type')).toStartWith('text/plain');
    const body = await res.text();
    expect(body).not.toMatch(/\{[^}]+\}/);
    for (const p of projects) expect(body).toContain(p.url.href);
  });

  test('the page has a strict CSP and rejects non-GET/HEAD', async () => {
    expect(get('/')!.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(await get('/', 'HEAD')!.text()).toBe('');
    expect(get('/', 'POST')!.status).toBe(405);
    expect(get('/site.css')).toBeNull();
  });
});
