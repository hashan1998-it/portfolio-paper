import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
const out = mkdtempSync(join(tmpdir(), 'portfolio-edge-'));
const config = join(source, 'deployment/cloudflare');
for (const path of [
  'public',
  'src',
  'scripts/check-resumes.mjs',
  'next.config.mjs',
  'postcss.config.mjs',
  'tsconfig.json',
]) {
  cpSync(join(source, path), join(out, path), { recursive: true });
}
for (const path of [
  'open-next.config.ts',
  'wrangler.jsonc',
  'worker.mjs',
  'gate.mjs',
  'pnpm-workspace.yaml',
]) {
  cpSync(join(config, path), join(out, path));
}
cpSync(join(config, 'adapter-lock.yaml'), join(out, 'pnpm-lock.yaml'));
const pkg = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8'));
Object.assign(pkg.devDependencies, {
  '@opennextjs/cloudflare': '1.21.1',
  wrangler: '4.160.1',
});
writeFileSync(join(out, 'package.json'), JSON.stringify(pkg, null, 2));
console.log(out);
