import { cpSync, mkdirSync, rmSync } from 'node:fs';

const output = new URL('./dist/', import.meta.url);
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(new URL('./index.html', import.meta.url), new URL('./index.html', output));
cpSync(new URL('./assets/', import.meta.url), new URL('./assets/', output), { recursive: true });
cpSync(new URL('./pages/', import.meta.url), new URL('./pages/', output), { recursive: true });
console.log('Cloudflare Pages static files built in dist/.');
