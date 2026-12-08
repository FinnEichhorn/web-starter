/// <reference types="vitest/config" />
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { name: string; version: string };

/** Every file under public/, as served paths (forward slashes). */
function listPublicFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((entry) => statSync(join(dir, entry)).isFile())
    .map((entry) => relative(dir, join(dir, entry)).split(sep).join('/'));
}

/**
 * Builds sw.js from src/sw.js, filling in the exact list of files to precache
 * and a version derived from them, so the app works offline after one visit
 * and updates itself when a new build is deployed.
 */
function serviceWorker(): Plugin {
  return {
    name: 'offline-service-worker',
    apply: 'build',
    // Run after Vite has added index.html to the bundle.
    enforce: 'post',
    generateBundle(_options, bundle) {
      const built = Object.keys(bundle).filter((file) => !file.endsWith('.map'));
      const files = [...new Set([...built, ...listPublicFiles('public')])].sort();
      // Version = hash of every file's content, so any change ships a new cache.
      const hash = createHash('sha256');
      for (const file of files) {
        const item = bundle[file];
        hash.update(file);
        if (!item) hash.update(readFileSync(join('public', file)));
        else hash.update(item.type === 'chunk' ? item.code : item.source);
      }
      const source = readFileSync('src/sw.js', 'utf8')
        .replace('__NAME__', pkg.name)
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__PRECACHE__', JSON.stringify(['./', ...files]));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

export default defineConfig({
  // Relative paths, so the build works from any folder (e.g. GitHub Pages /project-name/).
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [serviceWorker()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
