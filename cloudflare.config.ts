import { bindings, defineConfig } from 'cf/config';

import * as entrypoint from './src/worker.ts' with { type: 'cf-worker' };

/** leostera.dev: the project index, /llms.txt, and static assets. */
export default defineConfig(({ mode }) => {
  const local = mode === 'development';
  return {
    accountId: '0f436d2aabf1f872be90b8dd9d5715e6',
    worker: {
      name: 'leostera-dev-site',
      compatibilityDate: '2026-11-15',
      entrypoint,
      assets: { notFoundHandling: 'none', runWorkerFirst: ['/', '/cards.css', '/llms.txt'] },
      domains: local ? [] : ['leostera.dev'],
      workersDev: false,
      previewUrls: false,
      env: { ASSETS: bindings.assets() },
      observability: { enabled: true, logs: { enabled: true, invocationLogs: true, persist: true } },
    },
  };
});
