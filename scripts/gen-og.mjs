/**
 * Generates the Open Graph cards into public/og/.
 *
 * Runs as `prebuild`, so the version on the card can never drift from
 * src/data/site.ts — which the release process rewrites on every release.
 *
 * Text is drawn with a system font stack rather than the site's webfont:
 * librsvg (inside sharp) resolves fonts from the OS, and shipping a webfont
 * into it is not reliable across machines. At card size the difference is not
 * visible, and correctness beats a font match here.
 */
import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'og');

// Read the version straight out of the release-contract file.
const siteSrc = readFileSync(join(root, 'src', 'data', 'site.ts'), 'utf8');
const version = siteSrc.match(/version:\s*'([^']+)'/)?.[1] ?? '0.0.0';

const C = {
  bg: '#1e1f25',
  surface: '#25262d',
  line: '#3a3d45',
  text: '#e0e4e8',
  muted: '#a0a8b0',
  dim: '#707880',
  accent: '#569cd6',
  accentDark: '#4a8bc2',
};

const FONT = "-apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'SF Mono', Menlo, Monaco, 'Courier New', monospace";

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Greedy wrap so long titles break sensibly instead of overflowing. */
function wrap(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function card({ eyebrow, title, subtitle }) {
  const lines = wrap(title, 22).slice(0, 3);
  const startY = 300 - (lines.length - 1) * 38;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="50%" cy="0%" r="75%">
      <stop offset="0%" stop-color="${C.accent}" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="${C.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${C.accent}"/>
      <stop offset="100%" stop-color="${C.accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="${C.bg}"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Keycap mark, matching the app icon. -->
  <g transform="translate(80,68)">
    <rect x="0" y="8" width="56" height="49" rx="12" fill="${C.accentDark}"/>
    <rect x="0" y="1" width="56" height="49" rx="12" fill="${C.accent}"/>
    <path d="M31.3 8.5 L16.5 30 H24 L22.3 45 L37.5 24 H29.5 Z" fill="#fff"/>
  </g>
  <text x="152" y="108" font-family="${FONT}" font-size="34" font-weight="600" fill="${C.text}">Nolagmind</text>

  <rect x="80" y="168" width="220" height="3" fill="url(#rule)"/>

  ${
    eyebrow
      ? `<text x="80" y="222" font-family="${MONO}" font-size="21" letter-spacing="3" fill="${C.accent}">${esc(
          eyebrow.toUpperCase()
        )}</text>`
      : ''
  }

  ${lines
    .map(
      (line, i) =>
        `<text x="80" y="${startY + i * 76}" font-family="${FONT}" font-size="68" font-weight="700" fill="${
          C.text
        }">${esc(line)}</text>`
    )
    .join('\n  ')}

  <text x="80" y="${startY + lines.length * 76 + 26}" font-family="${FONT}" font-size="27" fill="${
    C.muted
  }">${esc(subtitle)}</text>

  <!-- Footer strip -->
  <rect x="0" y="546" width="1200" height="1" fill="${C.line}"/>
  <text x="80" y="592" font-family="${MONO}" font-size="21" fill="${C.dim}">nolagmind.com</text>
  <text x="1120" y="592" text-anchor="end" font-family="${MONO}" font-size="21" fill="${
    C.dim
  }">v${version} · Free · macOS</text>
</svg>`;
}

const cards = {
  default: {
    title: 'Notes at the speed of thought.',
    subtitle: 'A free, keyboard-first Markdown app for Mac.',
  },
  download: {
    eyebrow: 'Download',
    title: 'Get Nolagmind.',
    subtitle: 'Free, no account. macOS 11+, Apple Silicon.',
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'Every release.',
    subtitle: 'What changed, newest first.',
  },
  docs: {
    eyebrow: 'Docs',
    title: 'How it all works.',
    subtitle: 'Every feature, shortcut, and the systems behind them.',
  },
  vs: {
    eyebrow: 'Compare',
    title: 'Nolagmind vs everything else.',
    subtitle: '13 honest side-by-side comparisons.',
  },
  'vs-obsidian': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Obsidian',
    subtitle: 'Both local-first. Different philosophies.',
  },
  'vs-notion': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Notion',
    subtitle: 'Local files and offline, or a cloud workspace.',
  },
  'vs-bear': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Bear',
    subtitle: 'Plain files and free, or synced across Apple devices.',
  },
  'vs-apple-notes': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Apple Notes',
    subtitle: 'Free and preinstalled, or files you actually own.',
  },
  'vs-evernote': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Evernote',
    subtitle: '50 free notes for life, or unlimited for free.',
  },
  'vs-logseq': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Logseq',
    subtitle: 'An open outliner, or a fixed, instant Mac app.',
  },
  'vs-craft': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Craft',
    subtitle: 'A block editor, or plain files with no limits.',
  },
  'vs-joplin': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Joplin',
    subtitle: 'Cross-platform and encrypted, or fast and fixed.',
  },
  'vs-roam-research': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Roam Research',
    subtitle: '$15 to $41.67 a month, or free forever.',
  },
  'vs-octarine': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Octarine',
    subtitle: 'AI and cross-platform, or free with neither.',
  },
  'vs-anytype': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Anytype',
    subtitle: 'Typed objects and sync, or plain files, free.',
  },
  'vs-capacities': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Capacities',
    subtitle: 'Object-based and typed, or flat files, free.',
  },
  'vs-tana': {
    eyebrow: 'Comparison',
    title: 'Nolagmind vs Tana',
    subtitle: 'A web app with AI agents, or native and offline.',
  },
};

// Guard against a forgotten card: comparisons.ts and this file are otherwise
// unlinked, and a missing vs-<slug> entry fails silently as a 404 OG image.
const comparisonsSrc = readFileSync(join(root, 'src', 'data', 'comparisons.ts'), 'utf8');
const comparisonSlugs = [...comparisonsSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const missingCards = comparisonSlugs.filter((slug) => !cards[`vs-${slug}`]);
if (missingCards.length) {
  throw new Error(`Missing OG card(s) for: ${missingCards.map((s) => `vs-${s}`).join(', ')}`);
}

// llms.txt is hand-written; fail if a docs page or comparison is missing from it.
const llms = readFileSync(join(root, 'public', 'llms.txt'), 'utf8');
const docSlugs = readdirSync(join(root, 'src', 'content', 'docs'))
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.slice(0, -3));
const missingDocs = docSlugs.filter((slug) => !llms.includes(`/docs/${slug}`));
const missingVs = comparisonSlugs.filter((slug) => !llms.includes(`/vs/${slug}`));
if (missingDocs.length || missingVs.length) {
  const parts = [
    ...missingDocs.map((slug) => `/docs/${slug}`),
    ...missingVs.map((slug) => `/vs/${slug}`),
  ];
  throw new Error(`llms.txt is missing: ${parts.join(', ')}`);
}

mkdirSync(outDir, { recursive: true });

const written = [];
for (const [name, spec] of Object.entries(cards)) {
  const svg = card(spec);
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  writeFileSync(join(outDir, `${name}.png`), png);
  written.push(`${name}.png (${(png.length / 1024).toFixed(0)} KB)`);
}

console.log(`Generated ${written.length} OG cards at v${version}:`);
for (const w of written) console.log(`  ${w}`);
