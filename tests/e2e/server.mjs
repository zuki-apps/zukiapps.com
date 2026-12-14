/** Serves out/ with the site-wide headers from public/_headers, so the real CSP is tested. */
import { readFileSync } from 'node:fs';
import { startStaticServer } from '../../scripts/verify-export-routes.mjs';

const block = readFileSync('public/_headers', 'utf8').split(/\n\s*\n/).find((b) => b.startsWith('/*\n'));
const headers = Object.fromEntries(
  block.split('\n').slice(1).map((line) => {
    const at = line.indexOf(':');
    // http://127.0.0.1 has no https to upgrade to.
    return [line.slice(0, at).trim(), line.slice(at + 1).replace('; upgrade-insecure-requests', '').trim()];
  }),
);
await startStaticServer('out', 3918, headers);
