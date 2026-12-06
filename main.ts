// Entry program for The Seventh Chime (Node standard library only).
// Copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from the
// kit's vendor/makefun-game.ts. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output. Deterministic: files are copied in sorted order.

import { chmodSync, cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = resolve(join(fileURLToPath(import.meta.url), '..'));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// The output directory itself must stay: in the grader it is a mount point
// owned by root, and removing it fails (EACCES/EPERM) for the program's user.
// Clear only the entries inside it, tolerating an empty or absent directory.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
mkdirSync(join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });

cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outDir, 'dossier.json'), dossier);

// cpSync preserves the repository's read-only modes and writeFileSync /
// mkdirSync follow the process umask; pin every handed-in entry to a
// world-readable mode so the output does not depend on either.
const makeWorldReadable = (path: string): void => {
  const st = lstatSync(path);
  if (st.isDirectory()) {
    chmodSync(path, 0o755);
    for (const entry of readdirSync(path)) makeWorldReadable(join(path, entry));
  } else if (st.isFile()) {
    chmodSync(path, 0o644);
  }
};
for (const entry of readdirSync(outDir)) makeWorldReadable(join(outDir, entry));

console.log(`dossier.json written: ${dossier.length} bytes`);
