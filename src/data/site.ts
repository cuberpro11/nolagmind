/**
 * Single source of truth for the marketing site.
 *
 * RELEASE CONTRACT — `note-app/scripts/release.sh` and the `release-note-app`
 * skill update `version` here on every release. Nothing else in the codebase
 * may hardcode a version string; always read `site.version`.
 */
export const site = {
  name: 'Nolagmind',
  /** Bumped by the release process. Keep the key name and quote style. */
  version: '2.0.20',
  downloadUrl: 'https://nolagmind.com/downloads/Nolagmind_macOS.dmg',
  url: 'https://nolagmind.com',
  updateManifestUrl: 'https://nolagmind.com/noteapp/updates/latest.json',
  discordUrl: 'https://discord.gg/8bCf3mqvh',

  tagline: 'Notes at the speed of thought.',
  description:
    'Nolagmind is a free, keyboard-first markdown notes app for Mac. Your notes are plain .md files on your own disk — no account, no cloud, no AI.',
  shortDescription: 'A free, keyboard-first markdown notes app for Mac.',

  author: 'Nolagmind',
  email: 'nolagmind@gmail.com',

  requirements: {
    os: 'macOS 11 or later',
    arch: 'Apple Silicon',
    osMin: '11.0',
  },
} as const;

/**
 * Absolute page URL with a trailing slash, matching Netlify pretty URLs and
 * the sitemap. Home is already `/`.
 */
export function pageUrl(path: string): string {
  const url = new URL(path, site.url);
  if (url.pathname !== '/' && !url.pathname.endsWith('/')) {
    url.pathname += '/';
  }
  return url.href;
}

/**
 * Numbers used in marketing copy. Every one is a COUNT of something that
 * exists in the note-app source, checked against it — never a measurement.
 *
 * The site deliberately carries no timing figures. Nothing here (or anywhere
 * in the copy) may claim milliseconds, throughput, or a speed comparison,
 * because no such benchmark has been run. Do not reintroduce one.
 */
export const stats = {
  themes: 44,
  developerThemes: 30,
  /** Entries with category 'Keyboard Shortcut' in the app's own cheatsheet. */
  shortcuts: 85,
  /** Colon-prefixed commands in the search bar, each with a one-letter alias. */
  colonCommands: 7,
  maxPanes: 4,
  noteTypes: 3,
  welcomeNotes: 15,
} as const;

export type Site = typeof site;
