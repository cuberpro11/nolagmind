/**
 * FAQ content. Doubles as `FAQPage` JSON-LD, so every answer must:
 *   1. open with a direct, self-contained first sentence, and
 *   2. be plain text — no markup, no claims that only exist in an animation.
 * That first sentence is what answer engines quote.
 *
 * Kept short on purpose. This is the last thing before the download button,
 * not a manual — anything that needs more room belongs on its own page.
 * No answer may cite a timing figure; see the note in `site.ts`.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'Is Nolagmind free?',
    answer:
      'Yes, completely — no account, no trial, and no paid tier. There is nothing to unlock and nothing to subscribe to.',
  },
  {
    question: 'Where are my notes stored?',
    answer:
      'Your notes are plain Markdown files in a folder you pick on your own Mac. Open that folder in Finder, back it up, or put it in Git. There is no database and no proprietary format, so there is nothing to export if you leave.',
  },
  {
    question: 'Does Nolagmind use AI, or collect any data?',
    answer:
      'No to both. There is no AI, no assistant, and no model, and no analytics, telemetry, crash reporting, or account system. The app can reach exactly one domain — nolagmind.com — and only to check whether a newer version exists, at most once every four hours.',
  },
  {
    question: 'Does Nolagmind work offline?',
    answer:
      'Yes, entirely. Reading, writing, and searching your notes never touch the network.',
  },
  {
    question: 'Can I sync my notes between devices?',
    answer:
      'There is no built-in sync, but your vault is an ordinary folder, so anything that syncs folders works — iCloud Drive, Dropbox, Syncthing, or Git. Nolagmind reads from disk, so outside changes show up in the app.',
  },
  {
    question: 'Which platforms does Nolagmind support?',
    answer:
      'Nolagmind ships for macOS 11 or later on Apple Silicon. There is no iOS, iPad, Windows, Linux, or web version today.',
  },
  {
    question: 'How is Nolagmind different from Obsidian?',
    answer:
      'Both store notes as plain Markdown files you own, but Obsidian is built around a plugin ecosystem you assemble yourself. Nolagmind ships a fixed set with nothing to install: a search bar that doubles as a command palette, slash commands you write yourself, mind maps and boards as real note types, and 44 built-in themes.',
  },
];
