import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { fetchStars } from '../components/fleet-order.js';

const browser = {
  bundle: true,
  minify: true,
  jsx: 'automatic',
  target: 'es2022',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.woff': 'file' },
  assetNames: 'fonts/[name]-[hash]',
};
const server = 'dist/fleet-server.mjs';

const [stars] = await Promise.all([
  starCounts(),
  build({ ...browser, entryPoints: ['components/console.jsx'], outdir: 'dist/asteria-lcars', entryNames: 'console' }),
  build({ ...browser, entryPoints: ['components/fleet-client.jsx'], outdir: 'dist', entryNames: 'fleet' }),
  build({
    entryPoints: ['components/fleet-server.jsx'],
    outfile: server,
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    jsx: 'automatic',
  }),
]);

// Put the finished directory in the HTML, so it reads without JavaScript.
const { render, stardate } = await import(pathToFileURL(server).href);
const projects = JSON.parse(await readFile('dist/fleet.json', 'utf8'));
const data = { projects, stars, date: stardate(new Date()) };
const json = JSON.stringify(data).replaceAll('<', '\\u003c');
const page = await readFile('dist/index.html', 'utf8');
await writeFile(
  'dist/index.html',
  page.replace('<!--fleet-->', () => render(data)).replace('<!--fleet-data-->', () => `<script id="fleet-data" type="application/json">${json}</script>`),
);
await Promise.all([rm(server), rm('dist/fleet.json')]);

async function starCounts() {
  const token = process.env.GITHUB_TOKEN;
  try {
    return await fetchStars(token ? { authorization: `Bearer ${token}` } : {});
  } catch (error) {
    console.warn(`Using the counts in stars.json: ${error.message}`);
    return JSON.parse(await readFile('stars.json', 'utf8'));
  }
}
