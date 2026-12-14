/** Lets Node run the TypeScript sources directly, with the "@/" alias from tsconfig. */
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../../', import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith('@/')) return next(specifier, context);
    const url = new URL(specifier.slice(2), ROOT).href;
    const file = ['', '.ts', '.tsx', '.js'].map((ext) => url + ext).find((u) => existsSync(fileURLToPath(u)));
    return next(file ?? url, context);
  },
});
