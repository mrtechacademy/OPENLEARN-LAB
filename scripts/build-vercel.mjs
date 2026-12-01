// Build from an explicit public-file list. Server files and local account data stay outside the output.
import { copyFile, lstat, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'public-site');
const pages = [
  'index.html',
  'mugdhos-tutorial.html',
  '404.html',
  'academy.html',
  'builder.html',
  'chess.html',
  'voice-diagnostics.html',
  'chess-offline.js',
  'manifest.webmanifest',
  'privacy.html',
  'robots.txt',
  'terms.html',
];
const publicFolders = {
  assets: new Set(['.mp4', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.ico', '.woff2', '.txt']),
  books: new Set(['.txt']),
  css: new Set(['.css']),
  js: new Set(['.js', '.mjs', '.wasm', '.txt']),
};

async function copy(relative) {
  const destination = join(output, relative);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(root, relative), destination);
}

async function copyFolder(relative, allowed) {
  for (const entry of await readdir(join(root, relative), { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const path = join(relative, entry.name);
    if (entry.isDirectory()) await copyFolder(path, allowed);
    else if (entry.isFile() && allowed.has(extname(entry.name))) await copy(path);
  }
}

const previousBuild = await lstat(output).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
});
if (previousBuild) {
  if (!previousBuild.isDirectory() || previousBuild.isSymbolicLink() || dirname(output) !== root) {
    throw new Error('The build output must be a normal directory inside the website folder.');
  }
  await rm(output, { recursive: true });
}
await mkdir(output);
await Promise.all(pages.map(copy));
await Promise.all(
  Object.entries(publicFolders).map(([folder, allowed]) => copyFolder(folder, allowed)),
);
for (const name of ['index.html', 'chess.html']) {
  const path = join(output, name);
  const html = await readFile(path, 'utf8');
  await writeFile(
    path,
    html.replace('<head>', '<head>\n    <meta name="openlearn-mode" content="static">'),
  );
}
console.log('Built the public OpenLearn Lab website in public-site/');
