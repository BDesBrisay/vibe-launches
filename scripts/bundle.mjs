import { build } from 'esbuild';

await build({
  entryPoints: ['components/console.jsx'],
  outdir: 'dist/asteria-lcars',
  entryNames: 'console',
  bundle: true,
  minify: true,
  jsx: 'automatic',
  target: 'es2022',
  loader: { '.woff2': 'file', '.woff': 'file' },
  assetNames: 'fonts/[name]-[hash]',
});
