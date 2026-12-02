import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { quote } from '../src/landing.ts';
import { projects } from '../src/projects.ts';
import { handle } from '../src/worker.ts';

const get = (path: string, method = 'GET') => handle(new Request(`https://leostera.dev${path}`, { method }));

describe('leostera.dev', () => {
  test('renders the quote and links every project', async () => {
    const html = await get('/')!.text();
    expect(html).toContain("Everything I build is to help me understand better what&#39;s happening.");
    for (const p of projects) expect(html).toContain(`href="${p.url.href}"`);
  });

  test('every project icon exists', () => {
    for (const p of projects) expect(existsSync(join(import.meta.dir, '../public/icons', p.icon))).toBe(true);
  });

  test('serves llms.txt with the quote and every project', async () => {
    const res = get('/llms.txt')!;
    expect(res.headers.get('content-type')).toStartWith('text/plain');
    const body = await res.text();
    expect(body).toContain(quote);
    for (const p of projects) expect(body).toContain(p.url.href);
  });

  test('has a strict CSP and rejects non-GET/HEAD', async () => {
    expect(get('/')!.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(await get('/', 'HEAD')!.text()).toBe('');
    expect(get('/', 'POST')!.status).toBe(405);
    expect(get('/site.css')).toBeNull();
  });
});
