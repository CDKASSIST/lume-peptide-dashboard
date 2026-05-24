#!/usr/bin/env node
/**
 * Pre-deploy check: all referenced local assets exist.
 */
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const errors = [];

function exists(rel) {
  const p = path.join(ROOT, rel.replace(/^\//, ''));
  if (!fs.existsSync(p)) errors.push(`Missing: ${rel}`);
}

// Root files
[
  'index.html',
  'peptide-tracker.html',
  'manifest.json',
  'sw.js',
  'pwa.js',
  'offline.html',
  'package.json',
].forEach((f) => exists(f));

// Icons
[72, 96, 128, 144, 152, 167, 180, 192, 384, 512].forEach((s) =>
  exists(`/icons/icon-${s}x${s}.png`)
);
exists('/icons/icon-maskable-512x512.png');

// CSS
['variables.css', 'main.css', 'animations.css', 'pwa.css'].forEach((f) => exists(`/css/${f}`));

// JS from index.html
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...index.matchAll(/src="(\/(?:js|pwa)[^"]+)"/g)].map((m) => m[1]);
scripts.forEach(exists);

// Manifest icons
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
manifest.icons.forEach((icon) => exists(icon.src));

// SW local assets
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const swPaths = [...sw.matchAll(/'(\/[^']+)'/g)]
  .map((m) => m[1])
  .filter((p) => !p.startsWith('http'));
swPaths.forEach(exists);

// No duplicate pwa.js in js/
if (fs.existsSync(path.join(ROOT, 'js/pwa.js'))) {
  errors.push('Remove duplicate js/pwa.js — use root /pwa.js only');
}

if (errors.length) {
  console.error('Deploy verification FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

console.log('Deploy verification passed.');
console.log(`  ${scripts.length} scripts, ${manifest.icons.length} manifest icons, ${swPaths.length} SW assets`);
