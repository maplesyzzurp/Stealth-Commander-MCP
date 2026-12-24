import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('../', import.meta.url));
const options = {
  absWorkingDir: rootDir,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  sourcemap: false,
  legalComments: 'eof',
  logLevel: 'info'
};

await Promise.all([
  build({ ...options, entryPoints: ['web/App.jsx'], outfile: 'build/site/app.js' }),
  build({ ...options, entryPoints: ['web/DashboardFlow.jsx'], outfile: 'build/site/dashboard-flow.js' }),
  build({ ...options, entryPoints: ['web/site-bg.tsx'], outfile: 'build/site/site-bg.js' })
]);

execFileSync(
  process.execPath,
  [
    join(rootDir, 'node_modules/@tailwindcss/cli/dist/index.mjs'),
    '-i',
    'web/site-bg.css',
    '-o',
    'build/site/site-bg.css',
    '--minify'
  ],
  { cwd: rootDir, stdio: 'inherit' }
);
