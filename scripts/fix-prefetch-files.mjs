// Runs after `next build`. On Windows, Next.js saves its link-preload files as
// __next.about/__PAGE__.txt, but the browser asks for __next.about.__PAGE__.txt.
// This renames them. On Mac and Linux there is nothing to rename.
import fs from 'node:fs';
import path from 'node:path';

const folders = new Set();

for (const file of fs.readdirSync('out', { recursive: true })) {
  const parts = file.split(path.sep);
  const start = parts.findIndex((part) => part.startsWith('__next.'));
  const isNested = start !== -1 && start < parts.length - 1;
  if (!isNested || fs.statSync(path.join('out', file)).isDirectory()) continue;

  const parent = path.join('out', ...parts.slice(0, start));
  fs.renameSync(path.join('out', file), path.join(parent, parts.slice(start).join('.')));
  folders.add(path.join(parent, parts[start]));
}

for (const folder of folders) fs.rmSync(folder, { recursive: true });
