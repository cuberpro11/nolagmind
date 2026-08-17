/**
 * Comparison pages.
 *
 * Fair, but not deferential. Every page concedes what the competitor genuinely
 * does better — that concession is what makes the rest citable — but the
 * concession is bounded, and the refutation that follows it is longer.
 *
 * Every claim about a competitor must be publicly documented and uncontentious.
 * Anything uncertain is left out. Pricing and platform facts are checked at the
 * date in `updated`, and the page says so.
 *
 * NO TIMING CLAIMS. See the note in src/data/site.ts: nothing here may cite
 * milliseconds, throughput, a benchmark, or a speed comparison. `sections` is
 * long-form prose and is by far the easiest place to violate that by accident.
 * Describe mechanisms instead — a batched call, an index that persists, nothing
 * awaited before first paint. The assertion block at the bottom enforces it.
 */
import type { FaqItem } from './faq';

export interface ComparisonRow {
  feature: string;
  nolagmind: string;
  other: string;
  /** Who this row favours — drives the tick/cross styling. */
  edge: 'nolagmind' | 'other' | 'even';
}

export interface ComparisonSection {
  /**
   * Stable anchor. Hand-authored, NOT derived from `heading` — this is a public
   * URL fragment that gets cited, and it must survive copy edits to the heading.
   * Kebab-case, unique within a page, and not one of RESERVED_IDS below.
   */
  id: string;
  /** Argumentative and specific to this competitor. Rendered as an <h2>. */
  heading: string;
  /** Short ToC row, for when `heading` is too long to sit in a list. */
  tocLabel?: string;
  /** Paragraphs. May be empty for a section that is only a list. */
  body: string[];
  /** Optional list rendered after the paragraphs. */
  bullets?: string[];
  /** Optional single closing line after the bullets. */
  outro?: string;
}

export interface Comparison {
  slug: string;
  other: string;
  /** The competitor's homepage. Linked rel="nofollow noopener". */
  otherUrl: string;
  title: string;
  description: string;

  /** Two or three sharp sentences under the H1. Positioning, not detail. */
  deck: string;
  /** ISO date, YYYY-MM-DD. Drives the <time>, the disclaimer, and dateModified. */
  updated: string;
  /** Around 65 words. The first body paragraph, and the primary AEO payload. */
  intro: string;

  rows: ComparisonRow[];
  /** Three to five argumentative sections. */
  sections: ComparisonSection[];

  /** Narrow. Three bullets. */
  chooseOther: string[];
  /** Broad. Four or five bullets. */
  chooseNolagmind: string[];
  /** Optional "plenty of people use both" closer. */
  bothLine?: string;

  /** Four or five per page. Feeds both the accordion and FAQPage JSON-LD. */
  faq: FaqItem[];
}

export const comparisons: Comparison[] = [
  {
    slug: 'obsidian',
    other: 'Obsidian',
    otherUrl: 'https://obsidian.md',
    title: 'Nolagmind vs Obsidian',
    description:
      'Obsidian is a platform you assemble from 4,300-plus community plugins, with paid sync and publishing. Nolagmind is a Mac app that arrives assembled, free, with a search bar that reaches every feature. An honest comparison of both.',
    deck: 'Obsidian is a platform you assemble. Nolagmind is a Mac app that arrives assembled. Both keep your notes as plain Markdown files you own — the difference is how much work sits between installing the app and using it.',
    updated: '2026-08-12',
    intro:
      'Nolagmind and Obsidian agree on the thing that matters most: your notes are plain Markdown files in a folder you control, and neither app holds them hostage. From there they diverge sharply. Obsidian gives you a plugin API and a community of 4,300-plus extensions to build your own system. Nolagmind gives you a finished one, with no plugin system at all.',
    rows: [
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files with YAML frontmatter, in a folder you pick',
        other: 'Plain .md files with YAML frontmatter, in a folder you pick',
        edge: 'even',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free for personal use; sync from ~$4/mo, publish from ~$8/mo',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — 44 themes and every feature ship enabled',
        other: 'Community plugins and themes are installed and configured by you',
        edge: 'nolagmind',
      },
      {
        feature: 'Desktop runtime',
        nolagmind: 'Tauri 2 with a Rust backend — a native WebKit window',
        other: 'Electron — a bundled Chromium runtime',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands with one-letter aliases',
        other: 'A command palette and a quick switcher, as separate surfaces',
        edge: 'nolagmind',
      },
      {
        feature: 'Custom snippets',
        nolagmind: 'Built in — write a slash command in the editor, use it immediately',
        other: 'Through the core Templates plugin or community alternatives',
        edge: 'nolagmind',
      },
      {
        feature: 'Mind maps and boards',
        nolagmind: 'First-class note types in the same vault',
        other: 'Canvas ships built in; kanban comes from a community plugin',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes; retints the macOS title bar',
        other: 'A large community theme gallery, installed per vault',
        edge: 'even',
      },
      {
        feature: 'Graph view',
        nolagmind: 'Built in, with folder, tag, and note-type filters',
        other: 'Built in, with extensive filtering',
        edge: 'even',
      },
      {
        feature: 'Plugins',
        nolagmind: 'None, deliberately',
        other: '4,300-plus community plugins',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, Windows, Linux, iOS, and Android',
        edge: 'other',
      },
      {
        feature: 'Sync',
        nolagmind: 'None built in — iCloud, Dropbox, Syncthing, or Git on the folder',
        other: 'First-party paid encrypted sync, plus the same folder options',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Obsidian Does Well',
        body: [
          'Obsidian has the strongest plugin ecosystem in note-taking, and it is not close. Whatever workflow you have in mind, someone has built it: spaced repetition, Dataview queries over your frontmatter, Kanban boards, calendar integrations, Zotero bridges. Its mobile apps are genuinely good, its Canvas feature is well-executed, and first-party encrypted sync means you can pay once and stop thinking about it.',
          'If you want a system nobody else has, Obsidian is the right tool, and no honest comparison pretends otherwise. The question is what that flexibility costs you on the days you just want to write something down.',
        ],
      },
      {
        id: 'plugin-tax',
        heading: 'The Plugin Tax',
        tocLabel: 'The plugin tax',
        body: [
          'An extensible app is an unfinished app by design. The features you rely on are written by different people, on different schedules, with different ideas about how the app should behave — and every one of them runs inside your editor.',
          'That produces a specific kind of friction that Obsidian users know well. A plugin you depend on stops being maintained. An update changes a keybinding you had trained into your fingers. Two plugins claim the same shortcut. You spend an evening reading a forum thread about which of four task plugins is currently the good one, and the answer has changed since the last time you looked.',
          'Nolagmind has no plugin system, and that is the feature. Nothing third-party runs on the keystroke path, because there is no third party. The set of things the app does is the set it shipped with, so it cannot drift, cannot conflict with itself, and cannot break because a maintainer moved on.',
        ],
        outro:
          'This is a real trade. You give up the ceiling in exchange for a floor that never moves.',
      },
      {
        id: 'runtime',
        heading: 'Electron vs a Native Window',
        body: [
          'Obsidian is an Electron app: it bundles a full Chromium runtime and ships it with the program. That is what makes one codebase run on five platforms, and it is a reasonable engineering decision for a cross-platform product.',
          'Nolagmind is built with Tauri 2 and a Rust backend, drawing into the system WebKit view rather than a bundled browser. Because it only targets Apple Silicon Macs, it can make assumptions Obsidian cannot. Reading a vault is one batched call into Rust rather than one call per note. Nothing is awaited before the window paints for the first time. The backlink index is written to disk and read back on launch instead of being rebuilt from scratch every time you open the app.',
          'These are architectural facts, not a scoreboard — no timing figures are published for either app, and none should be inferred here. But they describe why a Mac-only app can behave differently from one that has to be five apps at once.',
        ],
      },
      {
        id: 'one-bar',
        heading: 'One Bar Instead of Three Surfaces',
        body: [
          'In Obsidian, finding a note, running a command, and changing a setting are three different interfaces. In Nolagmind they are one. ⌘O opens a search bar that is also the command palette, and seven colon commands change what it searches:',
        ],
        bullets: [
          'tag: or t: — filter by tag, and combine tags with and / or',
          'grep: or g: — full-text search inside every note, with each matching line shown',
          'settings: or s: — jump to any setting by name, without knowing which pane holds it',
          'keyboard: or k: — search all 85 shortcuts',
          'vault: or v: — switch, create, or delete a whole vault without leaving the keyboard',
          'sort: or so: — browse by folder, note type, or a property you defined yourself',
          'batch: or b: — select many notes, then move or delete the set with ⌘↵',
        ],
        outro:
          'There is nothing to install to get this, and nothing to configure. It is the same bar every time, in every vault.',
      },
      {
        id: 'gaps',
        heading: 'What Ships in the Box',
        body: [
          'A fair amount of what Obsidian users assemble from plugins is simply present in Nolagmind on first launch:',
        ],
        bullets: [
          'Mind maps and task boards as real note types in the same vault as your Markdown — not a canvas, and not a community kanban plugin',
          'A Task view that aggregates every board task across the vault into Overdue, Today, This week, and Later',
          'Custom slash commands you write yourself: type / and a name it has never seen, write the Markdown it should insert, and it is a command from then on',
          'Up to 4 split panes per workspace, each with its own independent history',
          '44 themes including 30 developer palettes — Gruvbox, Dracula, Nord, Catppuccin, Tokyo Night, Solarized and more — which also retint the native macOS title bar',
          'Wikilinks that rewrite themselves across the whole vault when you rename a note, plus backlinks and a graph view',
        ],
      },
    ],
    chooseOther: [
      'You depend on specific community plugins, or you enjoy building your own system',
      'You need your notes on iPhone, iPad, Android, Windows, or Linux',
      'You want first-party encrypted sync and the option to publish notes as a website',
    ],
    chooseNolagmind: [
      'You want every feature working on first launch, with nothing to install or configure',
      'You want a feature set that cannot drift, conflict, or break when a maintainer moves on',
      'You want mind maps, task boards, and a cross-vault task view without adding a plugin',
      'You want one search bar to reach notes, commands, settings, and shortcuts alike',
      'You want to pay nothing, create no account, and still keep plain files you can walk away with',
    ],
    bothLine:
      'Both apps read the same folder of Markdown. If you want to try Nolagmind against a vault you already have, point it at the folder — nothing is converted, and Obsidian will still open it tomorrow.',
    faq: [
      {
        question: 'Is Nolagmind a good Obsidian alternative?',
        answer:
          'It is a good alternative if your reason for leaving Obsidian is the setup burden rather than a missing feature. Nolagmind stores the same plain Markdown files in the same kind of folder, so switching costs nothing, but it ships a fixed feature set with no plugins to install. If you rely on specific community plugins, Obsidian remains the better fit.',
      },
      {
        question: 'Can I open my existing Obsidian vault in Nolagmind?',
        answer:
          'Yes. Both apps store plain .md files with YAML frontmatter in an ordinary folder, so you can point Nolagmind at an Obsidian vault and start reading immediately. Nothing is converted or moved, and Obsidian can keep using the same folder.',
      },
      {
        question: 'Does Nolagmind support plugins like Obsidian does?',
        answer:
          'No, and that is deliberate. Nolagmind has no plugin system, so nothing third-party runs inside the app. The trade is that the feature set is fixed and cannot break between updates, but you cannot extend it the way you can extend Obsidian.',
      },
      {
        question: 'Is Nolagmind free like Obsidian?',
        answer:
          'Nolagmind is free with no paid tier at all. Obsidian is free for personal use but charges for Sync and Publish, and requires a commercial licence for business use. Nolagmind has no add-ons to buy and no account to create.',
      },
      {
        question: 'Does Nolagmind have a graph view and backlinks?',
        answer:
          'Yes. Wikilinks, backlinks, and a force-directed graph view with folder, tag, and note-type filters are all built in. Wikilinks are also rewritten across the whole vault automatically when you rename a note.',
      },
    ],
  },
  {
    slug: 'notion',
    other: 'Notion',
    otherUrl: 'https://www.notion.com',
    title: 'Nolagmind vs Notion',
    description:
      'Notion is a cloud workspace for teams, with databases, collaboration, and AI now bundled into its $20-a-month Business plan. Nolagmind is a local, offline, single-player Markdown app with no account and no AI. When each one is right.',
    deck: 'Notion is a cloud workspace built for teams. Nolagmind is a local app built for one person thinking. If several people need to edit the same page, use Notion. If you need somewhere private and immediate to write, that is a different product.',
    updated: '2026-08-12',
    intro:
      'These two apps are not really competing for the same job. Notion is a hosted workspace with relational databases, permissions, and real-time collaboration, and it needs an account and a network connection to be itself. Nolagmind is a single-player desktop app that keeps plain Markdown files on your own Mac, works with the Wi-Fi off, and has no account at all.',
    rows: [
      {
        feature: 'Storage',
        nolagmind: 'Plain .md files on your own disk',
        other: 'Hosted in Notion’s cloud; export produces Markdown or HTML',
        edge: 'nolagmind',
      },
      {
        feature: 'Works offline',
        nolagmind: 'Fully — there is no server to reach',
        other: 'Limited; the product is built around the hosted workspace',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free tier; Plus $10/mo, Business $20/mo per member, billed annually',
        edge: 'nolagmind',
      },
      {
        feature: 'AI',
        nolagmind: 'None, deliberately',
        other: 'Full Notion AI requires the $20/mo Business plan',
        edge: 'nolagmind',
      },
      {
        feature: 'Telemetry',
        nolagmind: 'None. One domain is contacted, only to check for updates',
        other: 'Standard product analytics, as with most cloud services',
        edge: 'nolagmind',
      },
      {
        feature: 'Keyboard control',
        nolagmind: '85 shortcuts; one bar reaches notes, commands, settings, and shortcuts',
        other: 'Slash commands and quick-find; much of the app is pointer-driven',
        edge: 'nolagmind',
      },
      {
        feature: 'Leaving',
        nolagmind: 'Nothing to export — the files are already yours',
        other: 'Bulk export to Markdown or HTML, then reorganise what comes out',
        edge: 'nolagmind',
      },
      {
        feature: 'Collaboration',
        nolagmind: 'None — it is a single-player app',
        other: 'Real-time multiplayer editing, comments, and permissions',
        edge: 'other',
      },
      {
        feature: 'Databases',
        nolagmind: 'Note properties you define, sortable and filterable from the search bar',
        other: 'Full relational databases with many view types',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'Web, macOS, Windows, iOS, and Android',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Notion Does Well',
        body: [
          'Notion is the best product in the world at a specific thing: letting a group of people build a shared, structured workspace without writing any software. Relational databases with rollups and multiple views, granular permissions, real-time editing with comments, and a browser you can open on any machine — that combination is genuinely hard to replicate, and Notion makes it feel obvious.',
          'For a team wiki, a project tracker, or anything several people touch, Notion is the correct answer. Nolagmind does not compete for that work and is not trying to. What follows is about the other job — the one a lot of people are using Notion for by default.',
        ],
      },
      {
        id: 'not-yours',
        heading: 'Your Notes Live on Someone Else’s Server',
        body: [
          'In Notion, a note is a row in a hosted database. That has consequences that are easy to ignore right up until they matter.',
          'You cannot open a Notion page in another program. You cannot grep your notes. You cannot put them in Git, diff them, or write a script that touches them. If your connection is bad, the app is slow to become useful; if the service has an outage, your notes are unavailable; if you stop paying, your access changes. None of these are hypothetical complaints about Notion specifically — they are properties of any hosted workspace.',
          'In Nolagmind a note is a file. It sits in a folder you chose, in Finder, with a .md extension. Every tool on your Mac already understands it, because it is just text. Back it up with Time Machine, sync it with iCloud or Syncthing, open it in any editor written in the last thirty years.',
        ],
      },
      {
        id: 'ai',
        heading: 'Notion Sells You AI. Nolagmind Sells You Nothing.',
        tocLabel: 'The AI question',
        body: [
          'As of 2026, full Notion AI lives on the Business plan at $20 per member per month. The AI add-on that used to sit on top of cheaper tiers was folded into Business, and Custom Agents run on a metered credit system on top of that. If you want the AI features Notion is now built around, that is the price.',
          'Nolagmind has no AI. Not a cheaper model, not an opt-out toggle, not a setting buried in preferences — there is no assistant, no autocomplete, and no model anywhere in the app. Nothing you type is sent anywhere, because there is nowhere for it to be sent.',
          'For some people that is a missing feature. For people who write notes they would not paste into a chatbot — client work, medical details, half-formed ideas, anything under an NDA — it is the entire point.',
        ],
      },
      {
        id: 'leaving',
        heading: 'What Happens When You Leave',
        body: [
          'Every cloud tool has an export button, and Notion’s works. But export is a migration, and migrations have a cost: you get a zip of Markdown and HTML, your databases arrive as CSVs, your nested pages arrive as nested folders with generated names, and your internal links point at things that no longer exist. People put that off for years.',
          'There is no equivalent moment with Nolagmind, because there is nothing to extract. If you decide tomorrow that you dislike it, you delete the app and your notes are exactly where they already were — a folder of Markdown files with the names you gave them. The app is a way of reading and writing that folder, not a place your notes live.',
        ],
        outro: 'Nothing to export is a stronger guarantee than a good export button.',
      },
    ],
    chooseOther: [
      'You are working with a team and need shared pages, comments, and permissions',
      'You want relational databases with rollups and multiple views over your content',
      'You need access from a browser, a phone, or a Windows machine',
    ],
    chooseNolagmind: [
      'You want notes that are files on your disk rather than rows in a hosted database',
      'You want to work on a plane, in a basement, or with the network off entirely',
      'You do not want an account, a subscription, or an AI model near your writing',
      'You want to reach every feature from the keyboard instead of clicking through panels',
      'You want leaving to cost nothing, because there is no export step',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good Notion alternative?',
        answer:
          'It is a good alternative for personal notes, and a poor one for team work. Nolagmind has no collaboration, no permissions, and no relational databases, so it cannot replace Notion for a shared workspace. For one person who wants private, offline, local notes without an account or a subscription, it replaces Notion completely.',
      },
      {
        question: 'Can I import my Notion pages into Nolagmind?',
        answer:
          'You can export from Notion as Markdown and put the resulting files in a Nolagmind vault, since Nolagmind reads any folder of .md files. Expect to tidy up: Notion exports generate long folder and file names, and databases come out as CSV rather than notes.',
      },
      {
        question: 'Does Nolagmind work offline?',
        answer:
          'Yes, entirely. Reading, writing, and searching never touch the network, because there is no server involved. The only request the app ever makes is an update check against nolagmind.com, at most once every four hours.',
      },
      {
        question: 'Does Nolagmind have databases like Notion?',
        answer:
          'Not in the relational sense. You can define your own properties in a note’s frontmatter and then sort and filter by them from the search bar, and task boards aggregate into a vault-wide Task view. There are no relations, rollups, or linked databases.',
      },
      {
        question: 'Is Nolagmind free compared to Notion?',
        answer:
          'Nolagmind is free with no paid tier. Notion has a free tier, but Plus is $10 per member per month and Business — which is where full Notion AI now lives — is $20 per member per month, billed annually.',
      },
    ],
  },
  {
    slug: 'bear',
    other: 'Bear',
    otherUrl: 'https://bear.app',
    title: 'Nolagmind vs Bear',
    description:
      'Bear and Nolagmind are both beautiful Markdown apps for Apple hardware. Bear’s free tier is one device, with sync at $2.99 a month. Nolagmind is free on the Mac with everything unlocked, and stores plain files instead of a library.',
    deck: 'Bear and Nolagmind are the two best-looking Markdown apps on the Mac, and they disagree about almost everything else. Bear is a subscription library that syncs to your phone. Nolagmind is a free Mac app that writes plain files to a folder.',
    updated: '2026-08-12',
    intro:
      'If you are choosing between these two, you already care about how a writing app looks and feels — both clear that bar comfortably. The real decision is about ownership and price. Bear keeps your notes in a managed library and charges $2.99 a month to sync it across your Apple devices. Nolagmind keeps plain .md files in a folder you picked, costs nothing, and runs only on the Mac.',
    rows: [
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files in a folder you choose',
        other: 'A managed library; export to Markdown is supported',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. Every feature, on day one',
        other: 'Free tier is single-device; Pro is $2.99/mo or $29.99/yr',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in and free, including 30 developer palettes',
        other: 'Twenty-plus, on the paid tier',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'Search, plus the standard menu bar',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Markdown notes, with sketches on iOS',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'A single editor pane',
        edge: 'nolagmind',
      },
      {
        feature: 'Custom snippets',
        nolagmind: 'Slash commands you write yourself, per vault',
        other: 'Templates',
        edge: 'even',
      },
      {
        feature: 'Backlinks and graph',
        nolagmind: 'Wikilinks, backlinks, and a filterable graph view',
        other: 'Wikilinks and backlinks',
        edge: 'nolagmind',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, iOS, iPadOS, Apple Watch, and a public-beta web app',
        edge: 'other',
      },
      {
        feature: 'Sync',
        nolagmind: 'None built in — sync the folder with anything you like',
        other: 'iCloud sync across Apple devices, on the paid tier',
        edge: 'other',
      },
      {
        feature: 'Encryption',
        nolagmind: 'None — there is no sync to encrypt',
        other: 'Per-note encryption, on the paid tier',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Bear Does Well',
        body: [
          'Bear has one advantage Nolagmind cannot answer: it is on your phone. Notes you write at your desk are on your iPhone before you stand up, sync is one toggle and never thought about again, and a public-beta web app now covers the browser too. It has been shipping since 2016, it is polished in the way only a long-lived product gets, and its tag system is genuinely elegant.',
          'If you capture as much on a phone as at a desk, that settles it — Nolagmind is Mac-only and cannot serve you. The rest of this page is for people who mostly write at a Mac.',
        ],
      },
      {
        id: 'free-tier',
        heading: 'The Free Tier Is One Device',
        body: [
          'Bear’s free plan sounds generous and is narrower than it reads. You get unlimited notes and the full writing experience — but on a single device, with no sync. The things people actually want Bear for sit behind Bear Pro at $2.99 a month or $29.99 a year: syncing across your Mac, iPhone and iPad, per-note encryption, the twenty-plus theme collection, and export to PDF, HTML and DOCX.',
          'That is a fair price for what it is. It is worth being precise about the comparison, though: $29.99 a year for a Markdown editor, forever, against an app where the equivalent features are simply on.',
          'Nolagmind has no tiers. There is no Pro, no trial that lapses, no feature greyed out with a padlock, and no account to attach a card to. All 44 themes, all 85 shortcuts, all four split panes, mind maps, boards and the graph view are there the first time you open it.',
        ],
      },
      {
        id: 'library',
        heading: 'A Library Is Not a Folder',
        body: [
          'Bear stores notes in its own managed library rather than as files you can see. Export to Markdown exists and works, so this is not lock-in in the ugly sense — but there is a real difference between "you can get your notes out" and "your notes were never in".',
          'With a folder of .md files, the ordinary tools of a computer apply for free. You can grep the folder. You can put it under version control and see what you changed last March. You can point a static site generator at it, sync it with Syncthing, or open a note in any editor without launching Nolagmind at all. Nothing has to be exported first, because nothing was ever converted.',
          'Nolagmind also reads changes made from outside, so editing a note in another program and coming back works the way you would expect.',
        ],
      },
      {
        id: 'beyond-writing',
        heading: 'Past the Writing Surface',
        body: [
          'Both apps are pleasant places to type a paragraph. Nolagmind keeps going after that point, and this is where the two products stop resembling each other:',
        ],
        bullets: [
          'Mind maps and task boards are note types in the same vault, alongside your Markdown — plus a Task view that gathers every board task into Overdue, Today, This week, and Later',
          'Up to 4 split panes per workspace, each with independent history, so a source note and the note you are writing can sit side by side',
          'One bar (⌘O) that searches notes, runs commands, jumps to settings by name, greps inside note contents, and switches vaults',
          'Slash commands you define yourself: type / and a new name, write the Markdown it should insert, and it is yours from then on',
          '44 themes including 30 developer palettes, which also retint the native macOS title bar rather than only the editor',
        ],
      },
    ],
    chooseOther: [
      'You write on an iPhone or iPad as much as at a Mac and need them in sync',
      'You want per-note encryption and export to PDF, DOCX, or HTML',
      'You want a long-established app with a browser version in beta',
    ],
    chooseNolagmind: [
      'You want every feature unlocked from the first launch, with no subscription',
      'You want notes to be plain files in a folder rather than entries in a library',
      'You want mind maps, task boards, and a cross-vault task view alongside your writing',
      'You want a search bar that also runs commands, settings, and full-text search',
      'You want four split panes instead of one editor',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good Bear alternative?',
        answer:
          'It is a strong alternative if you write mainly on a Mac and dislike subscriptions, since Nolagmind is free, stores plain Markdown files, and unlocks every feature immediately. It is not an alternative if you need notes on an iPhone or iPad, because Nolagmind is macOS-only.',
      },
      {
        question: 'Can I move my Bear notes into Nolagmind?',
        answer:
          'Yes. Bear can export your notes as Markdown files, and Nolagmind reads any folder of .md files, so the exported folder becomes a vault directly. Bear-specific features such as per-note encryption do not carry across.',
      },
      {
        question: 'Does Nolagmind sync to iPhone like Bear does?',
        answer:
          'No. Nolagmind runs on macOS on Apple Silicon only, and has no built-in sync and no mobile app. Because your vault is an ordinary folder, you can sync it with iCloud Drive, Dropbox, or Syncthing, but there is no Nolagmind app on iOS to open it with.',
      },
      {
        question: 'Is Nolagmind really free, or is there a Pro tier?',
        answer:
          'It is free with no paid tier of any kind. There is no Pro version, no trial period, and no account. All 44 themes, mind maps, task boards, split panes, and the graph view are available immediately.',
      },
    ],
  },
  {
    slug: 'apple-notes',
    other: 'Apple Notes',
    otherUrl: 'https://www.apple.com/notes/',
    title: 'Nolagmind vs Apple Notes',
    description:
      'Apple Notes is free, preinstalled, and syncs everywhere with no setup. Nolagmind is also free, but stores plain files instead of a private database and adds a keyboard-first search bar, 44 themes, backlinks, and split panes.',
    deck: 'Apple Notes is already on your Mac, and free, and syncs to your phone. Nolagmind competes with it on the one axis Notes cannot move: your notes are files you own, in a folder you chose, that any program can read.',
    updated: '2026-08-12',
    intro:
      'Apple Notes is the default for good reason — zero setup, no cost, and it follows you across every Apple device. Nolagmind costs nothing either, so the comparison is not about price. It is about what a note is. In Notes, a note is a row in a private database Apple manages. In Nolagmind, a note is a .md file sitting in Finder where you put it.',
    rows: [
      {
        feature: 'Price',
        nolagmind: 'Free',
        other: 'Free',
        edge: 'even',
      },
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files in a folder you choose',
        other: 'A private local database synced via iCloud; export is manual, per note',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No account, ever',
        other: 'None for local notes; an Apple ID for iCloud sync',
        edge: 'nolagmind',
      },
      {
        feature: 'Markdown',
        nolagmind: 'Native — every note is a .md file on disk',
        other: 'Formatting shortcuts added in 2026; not stored as Markdown',
        edge: 'nolagmind',
      },
      {
        feature: 'Backlinks and graph view',
        nolagmind: 'Wikilinks, backlinks, and a filterable graph',
        other: 'Note links exist; no backlink pane or graph',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'Search, plus the standard menu bar',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, including 30 developer palettes',
        other: 'System light or dark appearance',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'Separate windows',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Notes, with sketches, scans, and checklists',
        edge: 'even',
      },
      {
        feature: 'Handwriting and scanning',
        nolagmind: 'Not a feature',
        other: 'Built in, with Apple Pencil support on iPad',
        edge: 'other',
      },
      {
        feature: 'Platforms and sync',
        nolagmind: 'macOS on Apple Silicon; sync the folder yourself',
        other: 'macOS, iOS, iPadOS, watchOS, visionOS, with free iCloud sync',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Apple Notes Does Well',
        body: [
          'Apple Notes wins the first thirty seconds of any comparison. It is already installed, it costs nothing, and iCloud sync is a single toggle that then works forever across your Mac, iPhone, iPad, Watch and Vision Pro. Document scanning, Apple Pencil handwriting, Siri capture, shared notes, and Apple Intelligence writing tools are all included at no cost.',
          'For quick capture across devices, nothing beats the app that is already on the lock screen. If that is the whole of what you need from a notes app, you do not need a different one.',
        ],
      },
      {
        id: 'not-yours',
        heading: 'Free, But Not Yours',
        body: [
          'Your Apple Notes are stored in a private database that Apple manages, synced through iCloud. There is no folder of files to look at, and there is no supported way to get everything out at once — export is per note, and it produces PDFs rather than text you can keep working with.',
          'That is fine while you are inside the Apple ecosystem and intend to stay. It becomes a problem the first time you want to do something ordinary with your own writing: search it with a command-line tool, put it under version control, feed it to a static site generator, or move it to a machine that is not a Mac.',
          'Nolagmind writes plain .md files with YAML frontmatter into a folder you picked. There is no database, no container, and nothing to export, because the notes were never anywhere else. If you delete Nolagmind, the folder is still sitting there.',
        ],
      },
      {
        id: 'keyboard',
        heading: 'There Is No Keyboard Path Through Notes',
        tocLabel: 'The keyboard path',
        body: [
          'Apple Notes is a pointer-driven app. You reach features through menus and toolbars, and there is no way to jump to a setting, a shortcut, or a filtered view by typing its name.',
          'Nolagmind is built the other way round. ⌘O opens one bar that resolves everything, with seven colon commands changing what it searches — grep: for full-text search inside note contents with matching lines shown, tag: for tag filters combined with and / or, settings: to jump to any setting by name, keyboard: to search all 85 shortcuts, vault: to switch vaults, sort: to browse by folder or property, and batch: to select many notes and move or delete the whole set.',
          'That is the difference between an app you operate and an app you drive. Eighty-five shortcuts cover the rest, and a wikilink rename rewrites every reference across the vault without you finding them.',
        ],
      },
      {
        id: 'gaps',
        heading: 'What Notes Has No Concept Of',
        body: [
          'Several things in Nolagmind have no Apple Notes equivalent at all, rather than a weaker version:',
        ],
        bullets: [
          'Backlinks — seeing every note that points at the one you are reading, and a graph view of the whole vault with folder, tag, and note-type filters',
          'Mind maps and task boards as real note types in the same vault, plus a Task view that gathers every board task into Overdue, Today, This week, and Later',
          'Custom slash commands: type / and a name it has never seen, write the Markdown it should insert, and it becomes a command you own',
          'Up to 4 split panes in one workspace, each with independent history',
          '44 themes, 30 of them developer palettes, which retint the native macOS title bar as well as the editor',
          'Frontmatter properties you define yourself, then sort and filter by from the search bar',
        ],
      },
    ],
    chooseOther: [
      'You want notes on iPhone, iPad, and Watch with free sync and zero setup',
      'You scan documents or write by hand with an Apple Pencil',
      'You want Siri capture, shared notes, and Apple Intelligence writing tools',
    ],
    chooseNolagmind: [
      'You want your notes to be plain files in Finder rather than rows in a private database',
      'You want backlinks and a graph view, which Notes has no equivalent for',
      'You want to reach every feature by typing instead of hunting through menus',
      'You want mind maps and task boards next to your writing',
      'You want your notes to outlive your decision to use any particular app',
    ],
    bothLine:
      'These two coexist well. Plenty of people keep Apple Notes for quick capture on a phone and keep anything they intend to reread in a Nolagmind vault.',
    faq: [
      {
        question: 'Why use Nolagmind when Apple Notes is free?',
        answer:
          'Both are free, so the reason is ownership and control rather than price. Nolagmind stores plain Markdown files in a folder you choose, which any program can read, and adds backlinks, a graph view, mind maps, task boards, split panes, and a keyboard-driven command bar that Apple Notes does not have.',
      },
      {
        question: 'Can I export Apple Notes into Nolagmind?',
        answer:
          'There is no clean bulk export from Apple Notes — the built-in option exports one note at a time as PDF. Most people either move notes across manually or use a third-party exporter to produce Markdown, which Nolagmind can then read directly as a vault.',
      },
      {
        question: 'Does Nolagmind sync to my iPhone like Apple Notes does?',
        answer:
          'No. Nolagmind is macOS-only on Apple Silicon and has no mobile app or built-in sync. Your vault is an ordinary folder, so it can live in iCloud Drive or Dropbox, but there is no Nolagmind app on iPhone to open it.',
      },
      {
        question: 'Does Nolagmind support Markdown better than Apple Notes?',
        answer:
          'Yes, in the sense that Markdown is the actual storage format rather than a typing convenience. Apple Notes added Markdown-style formatting shortcuts in 2026, but notes are stored in its own database. In Nolagmind every note is a .md file you can open in any editor.',
      },
    ],
  },
  {
    slug: 'evernote',
    other: 'Evernote',
    otherUrl: 'https://evernote.com',
    title: 'Nolagmind vs Evernote',
    description:
      'Evernote’s 2025 overhaul capped its free plan at 50 notes for the life of the account, with paid plans from about $99 a year. Nolagmind has no note limit, no subscription, no account, and stores plain files on your own disk.',
    deck: 'Evernote invented the modern notebook app and now charges about $99 a year to keep using it properly. Its free plan stops at 50 notes — not per month, but ever. Nolagmind has no ceiling, no tiers, and no account.',
    updated: '2026-08-12',
    intro:
      'Evernote spent a decade as the default place to put things, and a lot of people still have years of notes inside it. A November 2025 overhaul changed the terms sharply: the free plan now allows 50 notes total for the lifetime of the account, one notebook, and two devices, with Starter from about $99 a year and Advanced from about $250. That is the context for anyone comparing today.',
    rows: [
      {
        feature: 'Free-plan note limit',
        nolagmind: 'None — unlimited notes, forever',
        other: '50 notes total for the life of the account, 1 notebook, 2 devices',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Starter from ~$99/yr; Advanced from ~$250/yr',
        edge: 'nolagmind',
      },
      {
        feature: 'Storage',
        nolagmind: 'Plain .md files on your own disk',
        other: 'A hosted account; desktop export to .enex or PDF',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Works offline',
        nolagmind: 'Fully — there is no server to reach',
        other: 'Built around a hosted account and sync',
        edge: 'nolagmind',
      },
      {
        feature: 'Telemetry',
        nolagmind: 'None. One domain, contacted only to check for updates',
        other: 'Standard product analytics',
        edge: 'nolagmind',
      },
      {
        feature: 'Keyboard control',
        nolagmind: '85 shortcuts; one bar for notes, commands, settings, and search',
        other: 'Shortcuts plus a largely pointer-driven interface',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Rich-text notes, with tasks and calendar on paid tiers',
        edge: 'even',
      },
      {
        feature: 'Web clipper',
        nolagmind: 'Not a feature',
        other: 'Built in, saves full pages from any browser',
        edge: 'other',
      },
      {
        feature: 'Scanning and OCR',
        nolagmind: 'Not a feature',
        other: 'Built in, with search inside scanned text and images',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'Windows, macOS, iOS, Android, and web',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Evernote Still Does Well',
        body: [
          'Evernote’s web clipper remains the best in the category — it saves a readable version of a full page, not a link and a screenshot, and it has worked reliably for over a decade. Its OCR is genuinely useful: photograph a receipt or a whiteboard and the text inside becomes searchable. It runs on every platform including the browser, and it has business and team plans with real administration behind them.',
          'If clipping the web and searching scanned documents is the core of how you work, Evernote does something Nolagmind does not attempt at all. That is a real reason to stay.',
        ],
      },
      {
        id: 'fifty-notes',
        heading: 'Fifty Notes, Forever',
        body: [
          'The free tier deserves stating plainly, because it is easy to misread. It is not 50 notes a month, or 50 notes synced. It is 50 notes total, for the entire life of the account, alongside a one-notebook and two-device limit. A notes app that stops accepting notes is a trial with no end date.',
          'Past that, Starter runs about $99 a year and Advanced about $250, with month-to-month billing higher still. The plans that came before — Personal and Professional — were retired in the same overhaul, so long-time users did not merely see a price rise; they saw their tier disappear.',
          'Nolagmind has no note limit, no notebook limit, no device limit, and no tier structure to be reorganised out from under you. There is nothing to cap because there is no server bearing a cost — the notes are files on a disk you already own.',
        ],
      },
      {
        id: 'rent',
        heading: 'Paying Rent on Your Own Notes',
        body: [
          'A subscription note app has an awkward property: the longer you use it, the more it costs to leave, and the more expensive it is to keep. Ten years of Evernote at current Starter pricing is roughly a thousand dollars to retain access to things you wrote yourself. The value of your archive grows, and so does the leverage of the thing holding it.',
          'This is not an accusation of bad faith — hosting, sync, OCR and clipping cost real money to run, and Evernote charges for them. It is an argument about which model you want to be inside. A local app has no ongoing cost to pass on, so it does not have to invent one.',
          'Nolagmind is free and stays free because there is nothing to fund: no servers, no storage, no accounts, no analytics pipeline. The only network request it makes is an update check against a single domain, at most once every four hours.',
        ],
      },
      {
        id: 'migrating',
        heading: 'Nothing to Migrate, Ever Again',
        body: [
          'If you do move, the practical route is Evernote’s desktop export to .enex, then a converter into Markdown, then dropping the resulting folder in as a Nolagmind vault. It is not effortless, and note formatting and attachments need review afterwards.',
          'What is worth noticing is that this is the last migration. Once your notes are plain .md files in a folder, there is no next export, because there is no proprietary format to escape. Whatever you use in five years — a different editor, a script, a static site — reads the same files.',
        ],
        outro:
          'The strongest guarantee an app can offer is that leaving it requires no cooperation from the app.',
      },
    ],
    chooseOther: [
      'Your workflow depends on the web clipper and OCR search over scans and images',
      'You need Windows, Android, or browser access to the same notes',
      'You need business or team plans with administration and shared notebooks',
    ],
    chooseNolagmind: [
      'You do not want a lifetime 50-note ceiling on the free plan',
      'You do not want to pay about $99 a year, indefinitely, to read your own writing',
      'You want notes stored as plain files you back up yourself, not on a hosted account',
      'You want an app that works with the network off and reports nothing anywhere',
      'You want the migration you do now to be the last one you ever do',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good free Evernote alternative?',
        answer:
          'For personal notes on a Mac, yes — Nolagmind is free with no note limit, no account, and no subscription, where Evernote’s free plan now stops at 50 notes for the life of the account. It does not replace Evernote’s web clipper or OCR search, and it is macOS-only.',
      },
      {
        question: 'How do I move my Evernote notes to Nolagmind?',
        answer:
          'Export from the Evernote desktop app to .enex, convert those files to Markdown with a converter such as Yarle, and put the resulting .md files in a folder. Nolagmind opens any folder of Markdown files as a vault. Check formatting and attachments after converting.',
      },
      {
        question: 'What is Evernote’s free plan limit in 2026?',
        answer:
          'Following the November 2025 overhaul, the Evernote free plan is capped at 50 notes in total for the lifetime of the account, one notebook, and two devices. Paid plans start at roughly $99 a year for Starter and about $250 a year for Advanced.',
      },
      {
        question: 'Does Nolagmind have a web clipper?',
        answer:
          'No. Nolagmind has no browser extension and no web clipper, and does not attempt to replace that part of Evernote. It is a local editor for notes you write, not a capture tool for pages you find.',
      },
      {
        question: 'Will Nolagmind ever start charging?',
        answer:
          'There is no paid tier and no account system to attach billing to. The app has no servers, storage, or analytics to fund, which is the reason it can be free rather than a promise that it is.',
      },
    ],
  },
  {
    slug: 'logseq',
    other: 'Logseq',
    otherUrl: 'https://logseq.com',
    title: 'Nolagmind vs Logseq',
    description:
      'Logseq and Nolagmind are both free, local-first, and store plain text you keep. Logseq is an open-source outliner built on blocks and daily notes; Nolagmind writes long-form Markdown pages in a native Mac app with no plugins.',
    deck: 'Logseq and Nolagmind want the same thing — your notes as plain text on your own disk, free, with no account. They disagree about the shape of a note. Logseq is an outliner made of blocks. Nolagmind is a page you write into.',
    updated: '2026-08-12',
    intro:
      'These are close relatives, and picking between them is mostly a question of how you think. Logseq is open source under AGPL-3.0, block-based, organised around daily notes, and available on six platforms with optional paid sync. Nolagmind is closed source, Mac-only, and writes ordinary long-form Markdown pages, with mind maps and boards as separate note types rather than plugins.',
    rows: [
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free and open source; optional first-party sync around $5/mo',
        edge: 'even',
      },
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files in a folder you pick',
        other: 'Plain Markdown or Org-mode files in a folder you pick',
        edge: 'even',
      },
      {
        feature: 'Editing model',
        nolagmind: 'Long-form Markdown pages',
        other: 'A block outliner — every line is a nested bullet',
        edge: 'even',
      },
      {
        feature: 'Desktop runtime',
        nolagmind: 'Tauri 2 with a Rust backend — a native WebKit window',
        other: 'Electron — a bundled Chromium runtime',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — every feature and all 44 themes ship enabled',
        other: 'Plugins and themes are installed from a marketplace by you',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'A command palette, separate from search',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards, all built in',
        other: 'Outline pages and whiteboards, built in',
        edge: 'even',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A community theme marketplace',
        edge: 'even',
      },
      {
        feature: 'Open source',
        nolagmind: 'No',
        other: 'Yes, AGPL-3.0',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, Windows, Linux, iOS, Android, and web',
        edge: 'other',
      },
      {
        feature: 'Plugins',
        nolagmind: 'None, deliberately',
        other: 'A community plugin ecosystem',
        edge: 'other',
      },
      {
        feature: 'Sync',
        nolagmind: 'None built in — iCloud, Dropbox, Syncthing, or Git',
        other: 'Optional paid first-party sync, plus the same folder options',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Logseq Does Well',
        body: [
          'Logseq is one of the few note apps that deserves the word principled. It is open source under AGPL-3.0, it keeps your data as plain Markdown or Org-mode files you can read without it, and — unusually — it gates no features behind payment. The paid sync tier funds development rather than unlocking functionality, which is close to the opposite of the industry norm.',
          'Its outliner is excellent if outlining is how you think. Block references let you quote a single bullet in twenty places and edit it once. Daily notes make capture frictionless. It runs on Linux and Android, which Nolagmind never will.',
          'Nolagmind is not more ethical than Logseq, and it is not more open. It is a different shape.',
        ],
      },
      {
        id: 'outlines',
        heading: 'Outlines Are Not Documents',
        body: [
          'In Logseq, everything is a bullet. That is not a UI preference, it is the data model — a page is a tree of blocks, and prose lives inside bullet points whether or not the thing you are writing is a list.',
          'For fragments, meeting notes, and quick capture this is genuinely good. For an essay, a specification, a long piece of reasoning, or anything you intend to reread as a document, the outliner gets in the way. You end up fighting indentation to write paragraphs, and the resulting Markdown file is full of leading dashes that other tools then have to be told to ignore.',
          'Nolagmind writes plain paragraphs. A note is a document with WYSIWYG Markdown over a real .md file, and headings, lists and tables are things you use inside it rather than the substrate everything sits on. When you open that file elsewhere, it reads as prose because it is prose.',
        ],
        outro:
          'If you think in trees, Logseq is the better tool and this section is an argument for it. If you think in paragraphs, the outliner is a tax you pay on every note.',
      },
      {
        id: 'runtime',
        heading: 'Electron and the Cost of Being Everywhere',
        tocLabel: 'The cost of being everywhere',
        body: [
          'Logseq is an Electron app, which is how one codebase reaches macOS, Windows, Linux, Android, iOS and the browser. That reach is the product. The cost is that it bundles a full Chromium runtime and cannot make platform-specific assumptions.',
          'Nolagmind gives up all of that reach in exchange for the assumptions. It targets Apple Silicon Macs only, built on Tauri 2 with a Rust backend drawing into the system WebKit view. Reading a vault is one batched call into Rust rather than one call per note. Nothing is awaited before the window paints. The backlink index persists to disk and is read back on launch instead of being rebuilt each time.',
          'No timing figures are published for either app and none should be inferred from this. These are descriptions of how the two are built, and of what a Mac-only app is able to do that a six-platform app cannot.',
        ],
      },
      {
        id: 'built-in',
        heading: 'Three Note Types, No Marketplace',
        body: [
          'Both apps have a fixed core plus a way to extend it — except Nolagmind has no way to extend it, so the core has to be larger. What arrives switched on:',
        ],
        bullets: [
          'Mind maps and task boards as first-class note types in the same vault as your Markdown, plus a Task view aggregating every board task into Overdue, Today, This week, and Later',
          'One bar (⌘O) that searches notes, greps inside note contents, filters by tag with and / or, jumps to any setting by name, searches all 85 shortcuts, and switches vaults',
          'Slash commands you author yourself, stored per vault — type / and a new name, write the Markdown it inserts, and it exists',
          'Up to 4 split panes per workspace with independent per-pane history',
          '44 themes including 30 developer palettes, which also retint the native macOS title bar',
          'Wikilinks rewritten across the whole vault on rename, backlinks, and a graph view with folder, tag, and note-type filters',
        ],
      },
    ],
    chooseOther: [
      'You think in outlines and daily notes, and want block references',
      'You need Linux, Windows, Android, or iOS — Nolagmind is macOS-only',
      'You want open-source software you can audit, fork, or self-host',
    ],
    chooseNolagmind: [
      'You write documents and paragraphs rather than nested bullets',
      'You want a native Mac app rather than a bundled browser runtime',
      'You want mind maps and task boards without visiting a plugin marketplace',
      'You want one bar that reaches notes, commands, settings, and full-text search',
      'You want nothing to install or configure before the app is useful',
    ],
    bothLine:
      'Both read plain Markdown from an ordinary folder, so trying the other one costs an afternoon rather than a migration.',
    faq: [
      {
        question: 'Is Nolagmind better than Logseq?',
        answer:
          'Neither is better in general — they suit different thinking styles. Logseq is an open-source outliner that runs on six platforms and is stronger for block references and daily notes. Nolagmind is a macOS-only app for long-form Markdown pages with mind maps, boards, and a keyboard-driven command bar built in.',
      },
      {
        question: 'Can Nolagmind open my Logseq graph?',
        answer:
          'It can read the Markdown files, since both apps store plain .md in an ordinary folder. Logseq pages are written as bullet outlines, so notes will arrive with leading dashes, and Logseq-specific syntax such as block references and queries will not be interpreted.',
      },
      {
        question: 'Is Nolagmind open source like Logseq?',
        answer:
          'No. Logseq is open source under AGPL-3.0 and Nolagmind is not. If auditing or forking the code matters to you, that is a genuine reason to choose Logseq.',
      },
      {
        question: 'Does Nolagmind support block references?',
        answer:
          'No. Linking works at the note level with wikilinks and backlinks rather than at the block level, so you cannot reference and transclude a single bullet the way Logseq allows.',
      },
      {
        question: 'Is Nolagmind an Electron app?',
        answer:
          'No. It is built with Tauri 2 and a Rust backend, drawing into the system WebKit view rather than bundling a Chromium runtime. Logseq, like most cross-platform note apps, is built on Electron.',
      },
    ],
  },
  {
    slug: 'craft',
    other: 'Craft',
    otherUrl: 'https://www.craft.do',
    title: 'Nolagmind vs Craft',
    description:
      'Craft is a beautifully designed block editor with real-time collaboration across six platforms, capped at 1,500 blocks on the free plan. Nolagmind writes plain Markdown files with no block count, no storage meter, and no subscription.',
    deck: 'Craft is one of the best-looking documents apps ever made, and its free plan counts your blocks. Nolagmind is plainer and has no ceiling: every note is a Markdown file, and there is no tier above the one you are on.',
    updated: '2026-08-12',
    intro:
      'Craft earns its reputation on design. Page covers, image galleries, a block model that makes documents feel composed rather than typed, and native apps across Mac, iPhone, iPad, Windows, Android, web and Vision Pro. Nolagmind is a narrower product: one platform, one person, plain files. The comparison comes down to whether you want a designed document or a durable one.',
    rows: [
      {
        feature: 'Storage format',
        nolagmind: 'Always plain .md files on your disk',
        other: 'A proprietary block document; Markdown import and export supported',
        edge: 'nolagmind',
      },
      {
        feature: 'Free-tier limits',
        nolagmind: 'None',
        other: '1,500 blocks and 1GB of storage',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Capped free tier; Plus from about $4.79/mo billed annually',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'A command menu, in a largely pointer-driven interface',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in and free, including 30 developer palettes',
        other: 'A handful of visual themes',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'Single document view',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Documents with covers, galleries, and rich block layouts',
        edge: 'even',
      },
      {
        feature: 'Native app quality',
        nolagmind: 'Tauri 2 and Rust, macOS only',
        other: 'Genuinely native across Apple platforms',
        edge: 'even',
      },
      {
        feature: 'Collaboration',
        nolagmind: 'None — it is a single-player app',
        other: 'Real-time multi-user editing',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, Windows, iOS, Android, web, and Vision Pro',
        edge: 'other',
      },
      {
        feature: 'Document design tools',
        nolagmind: 'Themes and clean typography, no page-level design',
        other: 'Page covers, galleries, and styled block layouts',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Craft Does Well',
        body: [
          'Craft is the rare productivity app with genuine taste. Documents look composed rather than dumped — page covers, image galleries, considered typography, and block layouts that make an ordinary set of notes feel like something you would send to a client. Unlike most cross-platform note apps, its Apple clients are properly native, and it shows.',
          'It also does the things Nolagmind does not do at all: real-time collaboration, a browser you can open anywhere, and apps on Windows and Android. For shared documents that need to look good, Craft is an easy recommendation.',
        ],
      },
      {
        id: 'blocks',
        heading: 'Blocks Are Not Files',
        body: [
          'Craft supports Markdown import and export, which is better than most of its competitors. But the document you actually work in is Craft’s own block format, and export is a conversion step rather than a description of what is on disk.',
          'The distinction matters when the layout is the content. A Craft document leaning on covers, galleries and nested block styling does not survive the trip to Markdown intact — you get the words and lose the composition. The prettier the document, the more the export loses. That is not a flaw in Craft’s exporter; it is what happens when a rich format is flattened into a plain one.',
          'Nolagmind never has that problem, by having less to lose. Every note is already a .md file with YAML frontmatter. What you see is what is stored, so there is no conversion, no fidelity gap, and no export step at any point in the future.',
        ],
      },
      {
        id: 'ceiling',
        heading: '1,500 Blocks and a Storage Meter',
        body: [
          'Craft’s free plan allows 1,500 blocks and 1GB of storage. A block is roughly a paragraph, so that is a real working limit rather than a generous trial — an active note-taker reaches it in months, and every block after that requires Plus at about $4.79 a month billed annually.',
          'Metered free tiers change how you use an app in a way worth naming. You start deciding whether a thought is worth a block. You leave things uncaptured because the counter is running. A notes app should not make you ration notes.',
          'Nolagmind has no block count, no storage meter, no device limit, and no plan above the one you are already on. The constraint on how much you write is the size of your disk.',
        ],
      },
      {
        id: 'structure',
        heading: 'Structure Without a Subscription',
        body: [
          'Craft is a documents app that happens to hold notes. Nolagmind is a notes app with structure built into the vault rather than the page:',
        ],
        bullets: [
          'Mind maps and task boards as real note types beside your Markdown, with a Task view collecting every board task into Overdue, Today, This week, and Later',
          'Wikilinks that rewrite themselves across the vault on rename, backlinks, and a graph view filtered by folder, tag, or note type',
          'One bar (⌘O) for notes, commands, settings by name, full-text grep with matching lines shown, tag filters combined with and / or, and vault switching',
          'Slash commands you write yourself and reuse — the closest thing to Craft’s templates, except you author them in the editor in a few seconds',
          'Up to 4 split panes with independent history, and 44 themes that retint the macOS title bar',
        ],
      },
    ],
    chooseOther: [
      'You share documents with other people and need real-time collaboration',
      'You want page-level design — covers, galleries, and styled layouts',
      'You need Windows, Android, or browser access alongside your Mac',
    ],
    chooseNolagmind: [
      'You want notes that are always plain Markdown, not a format you export from',
      'You do not want a block counter or a storage meter on the free plan',
      'You want mind maps, boards, and a vault-wide task view included',
      'You want to drive the app from the keyboard rather than a pointer',
      'You want everything unlocked with no account and no subscription',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good Craft alternative?',
        answer:
          'It is a good alternative if you want durable plain-text notes without limits or a subscription, and a poor one if you value Craft’s document design and collaboration. Nolagmind has no covers, galleries, or multi-user editing, and runs only on macOS.',
      },
      {
        question: 'Can I move Craft documents into Nolagmind?',
        answer:
          'Yes, via Craft’s Markdown export — the resulting .md files can go straight into a Nolagmind vault. Expect to lose page-level design such as covers, galleries, and styled block layouts, since those do not exist in plain Markdown.',
      },
      {
        question: 'What is Craft’s free plan limit?',
        answer:
          'Craft’s free plan caps you at 1,500 blocks and 1GB of storage. Removing those limits requires Craft Plus, which is about $4.79 a month billed annually. Nolagmind has no block or storage limits and no paid tier.',
      },
      {
        question: 'Does Nolagmind support collaboration like Craft?',
        answer:
          'No. Nolagmind is a single-player app with no accounts, sharing, or real-time editing. If more than one person needs to edit the same document, Craft is the right tool.',
      },
    ],
  },
  {
    slug: 'joplin',
    other: 'Joplin',
    otherUrl: 'https://joplinapp.org',
    title: 'Nolagmind vs Joplin',
    description:
      'Joplin and Nolagmind are both free and store Markdown you own. Joplin is open source with encryption, a web clipper, and five platforms; Nolagmind is a native Mac app with a keyboard-first command bar and three note types built in.',
    deck: 'Joplin and Nolagmind agree on principles and disagree on scope. Joplin is open source, encrypted, and runs everywhere. Nolagmind runs on one platform and spends the difference on the interface.',
    updated: '2026-08-12',
    intro:
      'Joplin is the app people recommend when someone asks for a free, open-source, privacy-respecting note-taker, and the recommendation is sound. It stores Markdown locally, encrypts sync end-to-end, clips web pages, and runs on Windows, macOS, Linux, iOS and Android. Nolagmind matches it on price and on plain-text storage, then diverges: one platform, no plugins, no sync, and considerably more attention paid to how the app feels to use.',
    rows: [
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free; optional Joplin Cloud sync from about $3/mo',
        edge: 'even',
      },
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files in a folder you pick',
        other: 'Markdown, held in a local database with file export',
        edge: 'nolagmind',
      },
      {
        feature: 'Desktop runtime',
        nolagmind: 'Tauri 2 with a Rust backend — a native WebKit window',
        other: 'Electron — a bundled Chromium runtime',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'A command palette, plus a plugin-configurable interface',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Markdown notes with to-dos and attachments',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A small built-in set, plus community CSS',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'Editor and preview panes',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — everything ships enabled',
        other: 'Sync target, plugins, and themes are configured by you',
        edge: 'nolagmind',
      },
      {
        feature: 'Open source',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'other',
      },
      {
        feature: 'Encryption',
        nolagmind: 'Not applicable — there is no sync to encrypt',
        other: 'End-to-end encryption, built in',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'Windows, macOS, Linux, iOS, and Android',
        edge: 'other',
      },
      {
        feature: 'Web clipper',
        nolagmind: 'Not a feature',
        other: 'Built in, with a browser extension',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Joplin Does Well',
        body: [
          'Joplin is a serious piece of free software. It is open source, so you can audit exactly what it does with your notes. Its end-to-end encryption is real and applies before anything is uploaded, and you can sync to Joplin Cloud, Dropbox, OneDrive, Nextcloud, or a WebDAV server you run yourself — including one nobody else can see.',
          'It has a web clipper, a plugin ecosystem, and native apps on five platforms. For anyone who needs encrypted notes on Linux and Android for nothing, there is essentially no competitor, and Nolagmind is not one.',
        ],
      },
      {
        id: 'interface',
        heading: 'The Interface Is the Whole Difference',
        body: [
          'Joplin is engineered well and designed thinly. It looks like what it is — a capable open-source utility whose energy went into sync targets, encryption and platform coverage rather than into how it feels to type in. Many people configure a plugin set and a custom CSS theme to make it comfortable, which works, and is another evening of setup.',
          'Nolagmind spends its budget in the opposite place. It cannot sync, cannot encrypt, and runs on one platform — and in exchange, the parts you touch constantly are finished. WYSIWYG Markdown over the real file. 44 themes on first launch, 30 of them developer palettes, which retint the native macOS title bar rather than only the editor pane. 85 shortcuts. Four split panes with per-pane history.',
          'This is a straightforward trade and worth naming honestly: Joplin gives you more capability, Nolagmind gives you less friction.',
        ],
      },
      {
        id: 'runtime',
        heading: 'Open Source Is Not the Same as Native',
        body: [
          'Joplin is an Electron app — a bundled Chromium runtime, which is the standard way to ship one codebase to five platforms. Nolagmind is built on Tauri 2 with a Rust backend, drawing into the system WebKit view, and only targets Apple Silicon.',
          'That narrowness buys specific things. Reading a vault is one batched call into Rust rather than one call per note. Nothing is awaited before the window paints for the first time. The backlink index is written to disk and read back on launch instead of being rebuilt every session.',
          'No performance figures are published for either app and none should be inferred here — these are architectural descriptions, not measurements.',
        ],
      },
      {
        id: 'in-the-box',
        heading: 'What Ships Switched On',
        body: [
          'Joplin extends through plugins; Nolagmind has none, so the base has to carry more:',
        ],
        bullets: [
          'Mind maps and task boards as first-class note types in the same vault, with a Task view aggregating every board task into Overdue, Today, This week, and Later',
          'One bar (⌘O) that searches notes, greps note contents with matching lines shown, filters tags with and / or, jumps to settings by name, searches all 85 shortcuts, switches vaults, and batch-moves or deletes selections',
          'Slash commands you author yourself in the editor, stored per vault',
          'Wikilinks rewritten across the whole vault on rename, backlinks, and a filterable graph view',
          'Custom frontmatter properties you define, then sort and filter by from the search bar',
        ],
      },
    ],
    chooseOther: [
      'You need Linux, Windows, or Android, or encrypted sync you control',
      'You want to audit or self-host the software and its sync server',
      'You rely on a web clipper and a plugin ecosystem',
    ],
    chooseNolagmind: [
      'You work on a Mac and want the interface to be finished rather than assembled',
      'You want a native window rather than a bundled browser runtime',
      'You want mind maps, task boards, and a cross-vault task view without plugins',
      'You want 44 themes and 85 shortcuts working on first launch',
      'You want notes to be loose .md files in a folder rather than rows in a local database',
    ],
    faq: [
      {
        question: 'Is Nolagmind better than Joplin?',
        answer:
          'They optimise for different things. Joplin offers more capability — open source, end-to-end encrypted sync, a web clipper, plugins, and five platforms. Nolagmind offers a more finished macOS interface with three note types, 44 themes, and a keyboard-driven command bar, but no sync, encryption, plugins, or non-Mac clients.',
      },
      {
        question: 'Can I move my Joplin notes to Nolagmind?',
        answer:
          'Yes. Joplin can export notes as Markdown files, and Nolagmind opens any folder of .md files as a vault. Note that Joplin stores notes in a local database and exports on request, so this is an export rather than simply pointing at an existing folder.',
      },
      {
        question: 'Does Nolagmind offer encryption like Joplin?',
        answer:
          'No. Joplin encrypts notes end-to-end before syncing them; Nolagmind has no sync, so there is nothing in transit to encrypt. Files on disk rely on your Mac’s own FileVault disk encryption.',
      },
      {
        question: 'Is Nolagmind open source?',
        answer:
          'No. Joplin is open source and Nolagmind is not, so if auditing the code or self-hosting matters to you, Joplin is the better choice on that axis.',
      },
    ],
  },
  {
    slug: 'roam-research',
    other: 'Roam Research',
    otherUrl: 'https://roamresearch.com',
    title: 'Nolagmind vs Roam Research',
    description:
      'Roam Research pioneered bidirectional linking and still charges $15 to $41.67 a month for a hosted graph. Nolagmind gives you wikilinks, backlinks, and a graph view in a free, offline Mac app that stores plain files.',
    deck: 'Roam invented the workflow half this category copied, and it is still the most expensive way to buy it — $15 a month at the low end. Nolagmind has wikilinks, backlinks, and a graph view, costs nothing, and keeps your notes as files.',
    updated: '2026-08-12',
    intro:
      'Roam Research made bidirectional linking, daily notes, and block references mainstream, and it retains a devoted following. It is also a hosted product with an account requirement and a price that starts at $15 a month and reaches $41.67 for the Believer tier. Nolagmind covers the core linking idea — wikilinks, backlinks, a graph view — locally, for free, without an account or block-level references.',
    rows: [
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Pro $15/mo; Believer $41.67/mo, or $500 for five years',
        edge: 'nolagmind',
      },
      {
        feature: 'Storage',
        nolagmind: 'Plain .md files on your own disk',
        other: 'A hosted graph database; Markdown and JSON export available',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Works offline',
        nolagmind: 'Fully — there is no server to reach',
        other: 'Built around a hosted graph',
        edge: 'nolagmind',
      },
      {
        feature: 'Bidirectional links and backlinks',
        nolagmind: 'Built in, at note level',
        other: 'Built in, at note and block level',
        edge: 'even',
      },
      {
        feature: 'Graph view',
        nolagmind: 'Built in, with folder, tag, and note-type filters',
        other: 'Built in',
        edge: 'even',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards',
        other: 'Outline pages',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'Limited built-in theming; roam/js customisation',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'Search, plus roam/js customisation',
        edge: 'nolagmind',
      },
      {
        feature: 'Block references and queries',
        nolagmind: 'Note-level linking only; no block references',
        other: 'A native query language over individual blocks',
        edge: 'other',
      },
      {
        feature: 'Daily notes workflow',
        nolagmind: '⌘D opens today’s daily note in the same vault',
        other: 'The central organising workflow of the app',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'Web, plus native mobile apps',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Roam Does Well',
        body: [
          'Roam’s block model is still the most complete implementation of the idea it popularised. Every bullet has an address, so you can reference a single line in a dozen places and edit it once. Its query language runs over that structure and turns a graph into something closer to a database. Daily notes as the default entry point remains an excellent capture pattern that many apps have since copied.',
          'People who have built a serious Roam practice tend to describe it as thinking infrastructure rather than a notes app, and that is a fair description. If block-level references and queries are how you work, nothing here replaces them — Nolagmind does not have them.',
        ],
      },
      {
        id: 'price',
        heading: 'Fifteen Dollars a Month for a Text Editor',
        tocLabel: 'The price',
        body: [
          'Roam Pro is $15 a month. The Believer tier is $41.67 a month, or $500 for five years. There is no free plan, only a trial.',
          'At Pro pricing, five years of Roam is $900. That is not a criticism of hosted software in general — running a collaborative graph database costs money — but it is a lot to pay for a place to keep your own sentences, and it is a recurring cost with no end state. The bill continues for as long as you want to read what you wrote.',
          'Nolagmind is free with no tier above it. There is nothing to fund because there is no server: notes are files on a disk you already paid for, and the only network request the app makes is an update check against one domain, at most once every four hours.',
        ],
      },
      {
        id: 'hosted',
        heading: 'Your Graph Lives on Their Server',
        body: [
          'A Roam graph is hosted. That means an account, a connection for normal use, and a dependency on the company continuing to operate. Roam’s user base is considerably smaller than it was at its 2020-2021 peak, having lost ground to Obsidian and Logseq, which makes the dependency more worth thinking about than it once was.',
          'Export exists — Markdown and JSON — but a Roam export is not a folder of ordinary notes. Block references, queries and the daily-notes structure are the value, and they are exactly what does not survive being flattened into files. The more deeply you use Roam, the less your export resembles what you had.',
          'A Nolagmind vault has no equivalent risk, because there is nothing to depend on. The folder works whether or not anyone is still maintaining the app that wrote it.',
        ],
      },
      {
        id: 'linking',
        heading: 'Linking Without the Subscription',
        body: [
          'If what drew you to Roam is connected notes rather than the query language, most of that is here and free:',
        ],
        bullets: [
          'Wikilinks between notes, rewritten automatically across the entire vault when you rename a note',
          'Backlinks showing every note that points at the one you are reading, from an index that persists between launches',
          'A force-directed graph view of the whole vault, filterable by folder, tag, and note type',
          '⌘D for today’s daily note, in the same vault as everything else',
          'Mind maps as a real note type, for when the structure is the point',
          'grep: in the search bar for full-text search across every note, with each matching line shown',
        ],
      },
    ],
    chooseOther: [
      'Block-level references and the query language are central to how you think',
      'Daily notes as the primary organising structure is your established workflow',
      'You want a hosted graph with native mobile apps and public sharing',
    ],
    chooseNolagmind: [
      'You do not want to pay $15 to $41.67 a month to keep reading your own notes',
      'You want notes stored as files on your disk rather than in a hosted graph',
      'You want to work with the network off, with no account anywhere',
      'You want wikilinks, backlinks, and a graph view without a subscription',
      'You want mind maps and task boards alongside linked notes',
    ],
    faq: [
      {
        question: 'Is there a free alternative to Roam Research?',
        answer:
          'Nolagmind is free and covers the core linking features — wikilinks, backlinks, and a graph view — in an offline macOS app that stores plain Markdown files. It does not have Roam’s block-level references or query language, which are the features heaviest Roam users rely on.',
      },
      {
        question: 'How much does Roam Research cost in 2026?',
        answer:
          'Roam Pro is $15 a month and the Believer tier is $41.67 a month, or $500 for five years. There is no free tier, only a trial. Nolagmind is free with no paid tier.',
      },
      {
        question: 'Can I import a Roam graph into Nolagmind?',
        answer:
          'Partly. Roam exports Markdown and JSON, and Nolagmind reads any folder of .md files, but Roam-specific structure does not carry across — block references, queries, and the outline model have no equivalent, so expect to review what arrives.',
      },
      {
        question: 'Does Nolagmind have block references?',
        answer:
          'No. Linking is at the note level through wikilinks and backlinks. You cannot address, transclude, or query an individual block the way Roam allows.',
      },
      {
        question: 'Does Nolagmind have daily notes?',
        answer:
          'Yes. ⌘D opens today’s daily note in the same vault as your other notes. It is a convenience rather than the central organising structure it is in Roam.',
      },
    ],
  },
  {
    slug: 'octarine',
    other: 'Octarine',
    otherUrl: 'https://octarine.app',
    title: 'Nolagmind vs Octarine',
    description:
      'Octarine is the closest app to Nolagmind: keyboard-first, Markdown files you own, no cloud requirement. It adds an AI assistant, Git sync, and Windows and Linux support for $79 once. Nolagmind is free and has no AI at all.',
    deck: 'Octarine is the nearest thing to a direct competitor Nolagmind has — same instincts, same plain Markdown, same command-bar reflex. It costs $79 and includes AI. Nolagmind costs nothing and includes none.',
    updated: '2026-08-12',
    intro:
      'Of everything on this list, Octarine is the closest neighbour: private by default, notes as plain Markdown files you own, and a command bar that reaches every function without a mouse. Two things separate them. Octarine adds an AI assistant, chat over your notes, and Git-based sync, and runs on Windows and Linux too — for a $79 one-time price. Nolagmind has no AI anywhere, no sync, one platform, and no price.',
    rows: [
      {
        feature: 'Price',
        nolagmind: 'Free',
        other: '$79 one-time, rising for later buyers under early-access pricing',
        edge: 'nolagmind',
      },
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files you own',
        other: 'Plain Markdown files you own',
        edge: 'even',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'No',
        edge: 'even',
      },
      {
        feature: 'Command bar',
        nolagmind: 'Search bar doubling as the palette — 7 colon commands',
        other: 'A command bar reaching every function, no mouse required',
        edge: 'even',
      },
      {
        feature: 'AI',
        nolagmind: 'None anywhere in the app',
        other: 'Built-in writing assistant and chat over your notes',
        edge: 'even',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards in one vault',
        other: 'Markdown notes',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A smaller built-in set',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'Not a documented feature',
        edge: 'nolagmind',
      },
      {
        feature: 'Custom snippets',
        nolagmind: 'Slash commands you author yourself, per vault',
        other: 'Templates',
        edge: 'even',
      },
      {
        feature: 'Graph view',
        nolagmind: 'Built in, with folder, tag, and note-type filters',
        other: 'Built in',
        edge: 'even',
      },
      {
        feature: 'Sync',
        nolagmind: 'None built in — iCloud, Dropbox, Syncthing, or Git on the folder',
        other: 'Built-in Git sync and version history via GitHub or GitLab',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, Windows, and Linux',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Octarine Does Well',
        body: [
          'Octarine gets the fundamentals right in a way most of this list does not. Your notes are Markdown files you control, there is no account, and the command bar means you can operate the app without reaching for a pointer. If you like Nolagmind’s premise, you will recognise Octarine’s.',
          'It then adds three things Nolagmind does not have: an AI writing assistant with a chat interface over your own notes, built-in Git sync that versions your workspace through GitHub or GitLab, and Windows and Linux builds. Git-backed version history in particular is a genuinely good idea, and it is the feature most likely to decide this comparison on the merits.',
        ],
      },
      {
        id: 'ai',
        heading: 'You Are Buying AI You May Not Want',
        body: [
          'Octarine’s AI assistant and note-chat are headline features, and for many people that is exactly the appeal. It is worth being clear that they are part of what the $79 buys, whether or not you use them.',
          'Nolagmind takes the opposite position deliberately. There is no assistant, no autocomplete, no chat, and no model — not disabled by default, not opt-in, simply absent. Nothing you write leaves the machine, because there is no code path that would send it. For notes covering client work, health, unfinished thinking, or anything under an NDA, the absence is the feature rather than a gap in the feature list.',
          'This is the clearest fork between the two apps. If you want AI in your notes, Octarine is the better product and this page will not talk you out of it.',
        ],
      },
      {
        id: 'price',
        heading: 'The Price Goes Up. Ours Stays Zero.',
        body: [
          'Octarine uses an early-access model: $79 today, rising as features ship, with existing buyers locked in at what they paid. That is a fair and honest structure — early users are rewarded, and the price tracks the product.',
          'It still means the comparison is $79 against nothing, for two apps that share most of their premises. Nolagmind has no purchase, no licence key, no early-access tier, and no account to attach any of that to.',
          'If you are weighing them, the practical advice is to install Nolagmind first, because trying it costs nothing and takes about a minute. If it does not fit, your notes are already plain Markdown files that Octarine will open without conversion.',
        ],
      },
      {
        id: 'diverge',
        heading: 'Where the Two Actually Diverge',
        body: [
          'Beyond AI and platform coverage, the day-to-day differences are these:',
        ],
        bullets: [
          'Three note types in one vault — Markdown, mind maps, and task boards — plus a Task view gathering every board task into Overdue, Today, This week, and Later',
          'Up to 4 split panes per workspace, each with its own independent history',
          '44 themes including 30 developer palettes, which also retint the native macOS title bar',
          'Seven colon commands inside the search bar: tag:, grep:, settings:, keyboard:, vault:, sort:, and batch:, each with a one-letter alias',
          'Slash commands you write yourself in the editor and reuse per vault',
          'Built with Tauri 2 and a Rust backend for Apple Silicon specifically, rather than for three platforms at once',
        ],
      },
    ],
    chooseOther: [
      'You want an AI writing assistant and chat over your own notes',
      'You need Windows or Linux, not just macOS',
      'You want built-in Git sync and version history through GitHub or GitLab',
    ],
    chooseNolagmind: [
      'You want no AI anywhere near your notes, as a guarantee rather than a setting',
      'You would rather pay nothing than $79, for two apps with the same premises',
      'You want mind maps and task boards as real note types, not just linked pages',
      'You want 44 themes and four split panes out of the box',
      'You want a Mac app built for Apple Silicon rather than three platforms at once',
    ],
    bothLine:
      'Both apps read the same plain Markdown from an ordinary folder, so trying one does not commit you to it. Nothing is converted either way.',
    faq: [
      {
        question: 'How is Nolagmind different from Octarine?',
        answer:
          'Both are keyboard-first Markdown apps that store files you own with no account. Octarine costs $79 once, includes an AI assistant and Git sync, and runs on macOS, Windows, and Linux. Nolagmind is free, has no AI and no built-in sync, runs only on macOS, and adds mind maps, task boards, split panes, and 44 themes.',
      },
      {
        question: 'How much does Octarine cost?',
        answer:
          'Octarine is a $79 one-time purchase under an early-access model, where the price rises as new features ship but existing buyers keep the price they paid. Nolagmind is free with no paid tier.',
      },
      {
        question: 'Does Nolagmind have AI features like Octarine?',
        answer:
          'No, and this is deliberate. There is no assistant, autocomplete, chat, or model anywhere in the app, so nothing you write is ever sent off the machine. If you want AI assistance in your notes, Octarine is the better fit.',
      },
      {
        question: 'Can I use the same notes folder in both apps?',
        answer:
          'Yes. Both store plain Markdown files in ordinary folders, so the same vault can be opened in either without conversion. That makes trying both straightforward.',
      },
    ],
  },
  {
    slug: 'anytype',
    other: 'Anytype',
    otherUrl: 'https://anytype.io',
    title: 'Nolagmind vs Anytype',
    description:
      'Anytype is a local-first, end-to-end encrypted workspace built on typed objects and relations, free for personal use across five platforms. Nolagmind is a simpler Mac app with plain Markdown files, no object system, and no paid tier.',
    deck: 'Anytype and Nolagmind share a conviction — your notes should live on your machine, not someone’s server. They disagree about what a note is. Anytype makes it a typed object in an encrypted database. Nolagmind leaves it as a file.',
    updated: '2026-08-12',
    intro:
      'Anytype is one of the most ambitious local-first projects in the category: open source, end-to-end encrypted, peer-to-peer synced, and structured around custom object types and relations — effectively a private version of Notion’s databases. It runs on macOS, Windows, Linux, iOS and Android, free for personal use. Nolagmind is far narrower and flatter: plain .md files, one platform, no objects, no sync, no tiers.',
    rows: [
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files you can read without the app',
        other: 'A local-first encrypted object database — not raw Markdown files',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — open a folder and write',
        other: 'Object types and relations are modelled by you',
        edge: 'nolagmind',
      },
      {
        feature: 'Desktop runtime',
        nolagmind: 'Tauri 2 with a Rust backend — a native WebKit window',
        other: 'Electron — a bundled Chromium runtime',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'Search, in a largely pointer-driven interface',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A small built-in set',
        edge: 'nolagmind',
      },
      {
        feature: 'Split panes',
        nolagmind: 'Up to 4 per workspace, each with its own history',
        other: 'Single view with sidebars',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free for personal use; Builder $99/yr for more storage and seats',
        edge: 'even',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'No for local use; an identity key for sync',
        edge: 'even',
      },
      {
        feature: 'Graph view',
        nolagmind: 'Built in, with folder, tag, and note-type filters',
        other: 'Built in',
        edge: 'even',
      },
      {
        feature: 'Open source',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'other',
      },
      {
        feature: 'Encrypted sync',
        nolagmind: 'None built in',
        other: 'End-to-end encrypted peer-to-peer sync, included free',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'macOS, Windows, Linux, iOS, and Android',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Anytype Does Well',
        body: [
          'Anytype is attempting something genuinely hard and largely pulling it off: Notion’s structural power without Notion’s server. Your data stays on your devices, encrypted end-to-end, synced peer-to-peer between machines you own, with no company holding the keys. It is open source, so the claim is auditable rather than promised.',
          'The object model is real database thinking — custom types with relations between them, sets that query across your space, and collaborative shared spaces. The free tier is unusually generous for a product of this scope, and it covers five platforms including Linux and mobile.',
          'On privacy architecture, Anytype does more than Nolagmind does. Nolagmind has no sync to encrypt because it has no sync.',
        ],
      },
      {
        id: 'not-files',
        heading: 'Local-First Is Not the Same as Plain Files',
        body: [
          'This is the distinction that matters most, and it is easy to miss because both apps use the word local.',
          'Anytype stores your notes on your device in its own encrypted object database. That is excellent for privacy and it is not the same as having files. You cannot open an Anytype note in TextEdit, grep the folder, diff it in Git, or point a static site generator at it. Reading your notes requires Anytype, or a future tool that understands Anytype’s format. Export exists, but export is a conversion.',
          'Nolagmind writes .md files with YAML frontmatter into a folder you chose. The notes are readable by every text tool ever written, including ones that do not exist yet. There is no format to reverse-engineer if the app disappears, because the format is Markdown.',
        ],
        outro:
          'Local-first protects you from a company reading your notes. Plain files protect you from needing any particular program to read them yourself.',
      },
      {
        id: 'setup-tax',
        heading: 'Objects, Relations, and the Modelling Tax',
        tocLabel: 'The modelling tax',
        body: [
          'Anytype asks a question before you write: what kind of thing is this? Objects have types, types have relations, and getting value out of the system means designing a schema for your own life — deciding that a book has an author relation, that a meeting links to people, that a project has a status.',
          'For people who enjoy that, it is powerful and the payoff is real. For a lot of people it is a second job. Structure you have to design up front is structure you maintain forever, and half-built schemas rot: you stop tagging things properly, the sets stop being accurate, and the database view becomes less trustworthy than a plain search.',
          'Nolagmind has no object system at all. A note is a note. If you want structure, add frontmatter properties you define yourself and sort or filter by them from the search bar — but nothing requires it, and nothing degrades if you never do. The fallback is full-text search over every file, which needs no maintenance to stay correct.',
        ],
      },
      {
        id: 'simple',
        heading: 'The Simplest Thing That Works',
        body: [
          'Where Anytype adds a modelling layer, Nolagmind adds fixed tools that need no configuration:',
        ],
        bullets: [
          'Mind maps and task boards as note types in the same vault, with a Task view collecting every board task into Overdue, Today, This week, and Later',
          'One bar (⌘O) that searches notes, greps inside contents with matching lines shown, filters tags with and / or, jumps to any setting by name, searches all 85 shortcuts, and switches vaults',
          'Slash commands you author in the editor and reuse per vault',
          'Wikilinks rewritten across the whole vault on rename, backlinks, and a filterable graph view',
          'Up to 4 split panes with independent history, and 44 themes that retint the macOS title bar',
        ],
      },
    ],
    chooseOther: [
      'You want typed objects and relations — private, structured knowledge management',
      'You need Linux, Windows, Android, or iOS, or encrypted sync between your devices',
      'You want open-source software whose privacy claims you can audit',
    ],
    chooseNolagmind: [
      'You want notes as plain Markdown files any program can read, not an encrypted database',
      'You do not want to model object types before you can take a note',
      'You want a native Mac window rather than a bundled browser runtime',
      'You want mind maps and task boards without designing a schema for them',
      'You want a keyboard-first interface rather than a pointer-driven one',
    ],
    faq: [
      {
        question: 'Is Nolagmind more private than Anytype?',
        answer:
          'They are private in different ways. Anytype encrypts your data end-to-end and syncs it peer-to-peer, so no company can read it. Nolagmind has no sync, no account, and no telemetry at all, so nothing ever leaves your Mac — but files on disk are protected only by your Mac’s own FileVault encryption.',
      },
      {
        question: 'Does Anytype store notes as Markdown files?',
        answer:
          'No. Anytype stores data locally in its own encrypted object database rather than as plain files you can browse in Finder. It offers export, but you cannot open an Anytype note directly in another editor the way you can with a Nolagmind .md file.',
      },
      {
        question: 'Can I move from Anytype to Nolagmind?',
        answer:
          'Yes, via Anytype’s Markdown export — the resulting files can be dropped into a folder and opened as a Nolagmind vault. Object types, relations, and sets have no equivalent in Nolagmind, so that structure does not carry across.',
      },
      {
        question: 'Is Anytype free?',
        answer:
          'Anytype is free for personal use with sync storage included, and a Builder plan at $99 a year adds more storage and additional editors on shared spaces. Nolagmind is free with no paid tier and no storage limits, since notes are files on your own disk.',
      },
    ],
  },
  {
    slug: 'capacities',
    other: 'Capacities',
    otherUrl: 'https://capacities.io',
    title: 'Nolagmind vs Capacities',
    description:
      'Capacities organises notes as typed objects with daily notes, integrations, and an AI assistant, across six platforms from $9.99 a month. Nolagmind keeps flat Markdown files on a Mac, free, with no account, no AI, and no storage cap.',
    deck: 'Capacities wants you to model your knowledge before you file it — people, books, meetings, each a type. Nolagmind wants you to write the note. One of these has a monthly bill and a storage meter.',
    updated: '2026-08-12',
    intro:
      'Capacities is object-based knowledge management: you define content types, notes become typed objects with relations and daily notes, and a graph maps the connections, with an AI assistant on top. It runs on web, macOS, Windows, Linux, iOS and Android with integrations for tools like Todoist and Gmail. Nolagmind has no object system, no integrations and no AI — every note is a plain .md file on a Mac.',
    rows: [
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files on your disk',
        other: 'An object database with cloud sync — not raw files',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Free tier; Pro $11.99/mo, or $9.99/mo billed annually',
        edge: 'nolagmind',
      },
      {
        feature: 'Free-tier storage',
        nolagmind: 'No cap — notes are files on your own disk',
        other: '5GB of media storage',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — open a folder and write',
        other: 'Content types and structure are defined by you',
        edge: 'nolagmind',
      },
      {
        feature: 'AI',
        nolagmind: 'None anywhere in the app',
        other: 'AI assistant, on the Pro plan',
        edge: 'nolagmind',
      },
      {
        feature: 'Command palette',
        nolagmind: 'The search bar is the palette — 7 colon commands',
        other: 'Search, in a largely pointer-driven interface',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A small built-in set',
        edge: 'nolagmind',
      },
      {
        feature: 'Works offline',
        nolagmind: 'Fully — there is no server to reach',
        other: 'Offline support, with sync when reconnected',
        edge: 'even',
      },
      {
        feature: 'Graph view',
        nolagmind: 'Built in, with folder, tag, and note-type filters',
        other: 'Built in',
        edge: 'even',
      },
      {
        feature: 'Object and type system',
        nolagmind: 'None — flat notes with properties you define',
        other: 'Custom content types with relations',
        edge: 'other',
      },
      {
        feature: 'Platforms and integrations',
        nolagmind: 'macOS on Apple Silicon; no integrations',
        other: 'Six platforms; Todoist, Gmail, WhatsApp, Telegram',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Capacities Does Well',
        body: [
          'Capacities has the most coherent object model of any consumer notes app. Typed objects — a book, a person, a meeting — with relations between them and automatic backlinks produce a knowledge base that genuinely answers questions, not just a pile of documents. Daily notes handle capture, the graph view makes connections visible, and integrations pull in from Todoist, Gmail, WhatsApp and Telegram.',
          'Its free tier is unusually complete for a hosted product: unlimited spaces, objects and blocks, full sync across six platforms, offline support, and 5GB of media storage. If typed knowledge management appeals to you, Capacities is one of the best implementations available.',
        ],
      },
      {
        id: 'modelling',
        heading: 'You Model Your Life Before You Take a Note',
        tocLabel: 'Modelling before writing',
        body: [
          'Object-based systems ask a question at the moment of capture: what type is this? Answering well means having designed your types in advance — deciding what a project is, which relations it carries, how a meeting connects to the people in it.',
          'When it works, it is excellent. When it does not, it fails in a specific and familiar way: you stop assigning types properly during a busy week, the objects drift, your carefully built views quietly become wrong, and you end up trusting search more than the structure you spent a weekend designing. The system requires ongoing discipline to keep being true, and discipline is exactly what runs out first.',
          'Nolagmind removes the question. A note is a note; you write it and move on. Structure is optional and additive — define frontmatter properties if you want them and sort or filter by them from the search bar — and the fallback is full-text search across every file, which is correct without any maintenance at all.',
        ],
      },
      {
        id: 'cost',
        heading: 'A Monthly Bill and a Storage Meter',
        body: [
          'Capacities Pro is $11.99 a month, or $9.99 billed annually — roughly $120 a year — which unlocks unlimited storage, the AI assistant and priority support. The free tier’s 5GB media cap is generous until you start pasting images, at which point it is the thing that decides when you upgrade.',
          'It is also a hosted product, so your objects live on Capacities’ servers and reaching them means an account. Offline support exists, but the model is sync-first.',
          'Nolagmind has no subscription, no storage meter, no account and no server. Notes are files on a disk you already own, so the only limit is how much disk you have, and there is no tier above the one you are on because there is only one.',
        ],
      },
      {
        id: 'no-setup',
        heading: 'Structure You Do Not Have to Design',
        body: [
          'Nolagmind ships fixed structure instead of configurable structure — you get less flexibility and no setup:',
        ],
        bullets: [
          'Three note types in one vault: Markdown, mind maps, and task boards, with a Task view gathering every board task into Overdue, Today, This week, and Later',
          'Wikilinks rewritten across the whole vault on rename, backlinks, and a graph view filtered by folder, tag, or note type',
          'One bar (⌘O) for notes, commands, settings by name, full-text grep with matching lines shown, tag filters with and / or, and vault switching',
          'Frontmatter properties you define yourself, sortable and filterable — structure when you want it, absent when you do not',
          'Slash commands you author in the editor, 4 split panes with per-pane history, and 44 themes',
          'No AI reading your notes, and no telemetry reporting on how you use them',
        ],
      },
    ],
    chooseOther: [
      'You want typed objects and relations rather than flat pages',
      'You need Windows, Linux, Android, iOS, or browser access',
      'You want integrations with Todoist, Gmail, or Telegram, and an AI assistant',
    ],
    chooseNolagmind: [
      'You want to write the note without first deciding what type of thing it is',
      'You want plain Markdown files rather than objects in a hosted database',
      'You do not want a $9.99-a-month plan or a 5GB media ceiling',
      'You want no AI and no telemetry anywhere near your notes',
      'You want a keyboard-driven Mac app rather than a pointer-driven cross-platform one',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good Capacities alternative?',
        answer:
          'It is a good alternative if the object model is the part you do not want — Nolagmind keeps flat Markdown files with optional frontmatter properties, is free, and needs no account. It is not an alternative if typed objects, relations, integrations, or cross-platform sync are why you use Capacities.',
      },
      {
        question: 'How much does Capacities cost?',
        answer:
          'Capacities Pro is $11.99 a month, or $9.99 a month billed annually, which removes the free tier’s 5GB media storage cap and adds the AI assistant. Nolagmind is free with no paid tier and no storage limit.',
      },
      {
        question: 'Does Capacities store notes as files?',
        answer:
          'No. Capacities keeps content in its own object database synced to its servers rather than as plain files in a folder. Nolagmind stores every note as a .md file on your disk that any program can open.',
      },
      {
        question: 'Does Nolagmind have daily notes and a graph view?',
        answer:
          'Yes to both. ⌘D opens today’s daily note in the same vault, and a force-directed graph view with folder, tag, and note-type filters is built in, alongside wikilinks and backlinks.',
      },
    ],
  },
  {
    slug: 'tana',
    other: 'Tana',
    otherUrl: 'https://tana.inc',
    title: 'Nolagmind vs Tana',
    description:
      'Tana is a web-based outliner where supertags turn bullets into queryable data, now with AI agents, priced from $10 to $18 a month. Nolagmind is a free native Mac app with plain Markdown files, no outliner, and no AI.',
    deck: 'Tana is the most structurally ambitious note app in this comparison, and it lives in a browser tab and costs up to $18 a month. Nolagmind is a native Mac app with no supertags, no agents, and no bill.',
    updated: '2026-08-12',
    intro:
      'Tana’s idea is the supertag: tag any bullet in your outline and it gains structured fields you can query, filter and surface as a live dashboard elsewhere. By 2026 that has grown into an agentic system with AI that transcribes meetings and drafts outputs. It is a web app at heart, with mobile clients but no native desktop app, priced from $10 to $18 a month. Nolagmind is the opposite shape entirely.',
    rows: [
      {
        feature: 'Native Mac app',
        nolagmind: 'Yes — Tauri 2 and Rust, built for Apple Silicon',
        other: 'No — a web app, with mobile apps for iOS and Android',
        edge: 'nolagmind',
      },
      {
        feature: 'Price',
        nolagmind: 'Free. No paid tier exists',
        other: 'Plus $10/mo ($8 annual); Pro $18/mo ($14 annual)',
        edge: 'nolagmind',
      },
      {
        feature: 'Storage format',
        nolagmind: 'Plain .md files on your disk',
        other: 'A proprietary node graph, hosted',
        edge: 'nolagmind',
      },
      {
        feature: 'Account required',
        nolagmind: 'No',
        other: 'Yes',
        edge: 'nolagmind',
      },
      {
        feature: 'Works offline',
        nolagmind: 'Fully — there is no server to reach',
        other: 'Built around a hosted workspace',
        edge: 'nolagmind',
      },
      {
        feature: 'AI',
        nolagmind: 'None anywhere in the app',
        other: 'AI agents that transcribe meetings and generate drafts',
        edge: 'nolagmind',
      },
      {
        feature: 'Setup before first use',
        nolagmind: 'None — open a folder and write',
        other: 'Supertags and field schemas are designed by you',
        edge: 'nolagmind',
      },
      {
        feature: 'Note types',
        nolagmind: 'Markdown, mind maps, and task boards',
        other: 'Outline nodes',
        edge: 'nolagmind',
      },
      {
        feature: 'Themes',
        nolagmind: '44 built in, 30 of them developer palettes',
        other: 'A small built-in set',
        edge: 'nolagmind',
      },
      {
        feature: 'Structured fields',
        nolagmind: 'Frontmatter properties you define, sortable from the search bar',
        other: 'Supertags — any node carries typed, queryable fields',
        edge: 'other',
      },
      {
        feature: 'Live queries and dashboards',
        nolagmind: 'Not a feature',
        other: 'Live searches powering dynamic dashboards',
        edge: 'other',
      },
      {
        feature: 'Platforms',
        nolagmind: 'macOS on Apple Silicon',
        other: 'Web, iOS, and Android',
        edge: 'other',
      },
    ],
    sections: [
      {
        id: 'strengths',
        heading: 'What Tana Does Well',
        body: [
          'Supertags are the most interesting idea in note-taking in years. Tag a bullet as a meeting and it gains fields — attendees, date, project — which means it is simultaneously a line in your notes and a row in a database you never had to build. Live searches then assemble those rows into dashboards that stay current on their own.',
          'The 2026 agentic layer extends this: AI that joins meetings, transcribes in dozens of languages, and turns discussion into structured outputs automatically. For people whose work is meetings and projects, that is a genuinely different category of tool, and Nolagmind does not attempt any of it.',
        ],
      },
      {
        id: 'browser',
        heading: 'A Browser Tab Is Not an App',
        body: [
          'Tana is fundamentally a web application. There are mobile apps for iOS and Android, but on a desktop you are working in a browser against a hosted workspace, which has consequences you feel every day rather than occasionally.',
          'Your notes need a connection to be normal. They are subject to a company’s uptime and continued operation. They sit in a tab among thirty other tabs, competing for the same attention you opened the notes app to protect. And your writing lives in a proprietary node graph on someone else’s infrastructure.',
          'Nolagmind is a native window built with Tauri 2 and a Rust backend, targeting Apple Silicon specifically rather than every platform at once. Reading a vault is one batched call into Rust rather than one call per note. Nothing is awaited before the window paints. The backlink index persists to disk between launches instead of rebuilding. Whether the network is up is irrelevant, because nothing is ever fetched.',
        ],
      },
      {
        id: 'supertag-cost',
        heading: 'Supertags Have a Setup Cost',
        body: [
          'The power of supertags is proportional to how well you have designed them, which means the work comes first. You decide what a project is, which fields it carries, how meetings relate to people, what your queries should surface. Tana users describe a real learning curve, and it is real.',
          'That investment pays off if your notes are operational — tracking projects, people and commitments over time. It pays off considerably less if what you mostly do is write things down and read them later, in which case you have built a database to hold prose.',
          'Nolagmind has no schema layer. You write the note. If you want structure, frontmatter properties you define yourself are there and sortable from the search bar, and mind maps and task boards exist as their own note types — but nothing has to be modelled before the app is useful, and nothing decays if you stop maintaining it.',
        ],
      },
      {
        id: 'no-agents',
        heading: 'No Agents, No Account, No Subscription',
        body: [
          'The gap between these two products is widest on what Nolagmind refuses to include:',
        ],
        bullets: [
          'No AI of any kind — no agents, no transcription, no drafting, no model. Nothing you write leaves the Mac, because no code path sends it',
          'No account, no workspace, and no company holding your notes',
          'No subscription, at any tier, ever — against $10 to $18 a month',
          'Three note types in one vault, plus a Task view collecting every board task into Overdue, Today, This week, and Later',
          'One bar (⌘O) reaching notes, commands, settings by name, full-text grep, tag filters, and vault switching, backed by 85 shortcuts',
          '44 themes including 30 developer palettes, four split panes with per-pane history, and wikilinks that rewrite across the vault on rename',
        ],
      },
    ],
    chooseOther: [
      'You want supertags — structured, queryable fields on any bullet',
      'You want AI agents that transcribe meetings and generate structured output',
      'You work across a browser, iPhone, and Android rather than one Mac',
    ],
    chooseNolagmind: [
      'You want a native Mac app rather than a workspace in a browser tab',
      'You want no AI agents anywhere near your notes',
      'You do not want to pay $10 to $18 a month for a place to write',
      'You want plain Markdown files instead of nodes in a hosted graph',
      'You want to start writing without designing a schema first',
    ],
    faq: [
      {
        question: 'Is Nolagmind a good Tana alternative?',
        answer:
          'It is a good alternative if you want a fast native Mac app with plain-text notes and no subscription, and a poor one if supertags and AI agents are why you use Tana. Nolagmind has no structured-field system, no live queries, and no AI.',
      },
      {
        question: 'How much does Tana cost in 2026?',
        answer:
          'Tana Plus is $10 a month, or $8 billed annually, and Tana Pro is $18 a month, or $14 billed annually. A free tier exists. Nolagmind is free with no paid tier.',
      },
      {
        question: 'Does Tana have a native desktop app?',
        answer:
          'Tana is primarily a web application, with mobile apps for iOS and Android rather than a native macOS or Windows desktop client. Nolagmind is a native macOS app built with Tauri 2 and a Rust backend.',
      },
      {
        question: 'Does Nolagmind have anything like supertags?',
        answer:
          'Not equivalently. You can define your own frontmatter properties on a note and then sort and filter by them from the search bar, but there are no typed fields on individual bullets and no live queries building dashboards.',
      },
    ],
  },
];

/**
 * Build-time integrity checks. These run during static generation, so a
 * violation fails `npm run build` rather than shipping to the site.
 */
const RESERVED_IDS = new Set(['glance', 'who-other', 'who-nolagmind', 'faq', 'contents', 'cta']);

/** Phrasings that would break the no-benchmark rule in src/data/site.ts. */
const BANNED_CLAIMS = [
  /\b\d+\s?(ms|milliseconds?|microseconds?|seconds?)\b/i,
  /\bbenchmark(s|ed|ing)?\b/i,
  /\b(faster|slower|quicker)\s+than\b/i,
  /\btimes?\s+(faster|slower)\b/i,
];

for (const comparison of comparisons) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(comparison.updated)) {
    throw new Error(
      `comparisons: "${comparison.slug}" has a non-ISO \`updated\` value: ${comparison.updated}`
    );
  }

  const seen = new Set<string>();
  for (const section of comparison.sections) {
    if (RESERVED_IDS.has(section.id)) {
      throw new Error(
        `comparisons: "${comparison.slug}" section id "${section.id}" collides with a reserved page anchor`
      );
    }
    if (seen.has(section.id)) {
      throw new Error(`comparisons: "${comparison.slug}" has a duplicate section id "${section.id}"`);
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(section.id)) {
      throw new Error(`comparisons: "${comparison.slug}" section id "${section.id}" is not kebab-case`);
    }
    seen.add(section.id);
  }

  const prose = [
    comparison.deck,
    comparison.intro,
    comparison.description,
    comparison.bothLine ?? '',
    ...comparison.chooseOther,
    ...comparison.chooseNolagmind,
    ...comparison.sections.flatMap((s) => [
      s.heading,
      ...s.body,
      ...(s.bullets ?? []),
      s.outro ?? '',
    ]),
    ...comparison.faq.flatMap((f) => [f.question, f.answer]),
    ...comparison.rows.flatMap((r) => [r.feature, r.nolagmind, r.other]),
  ].join('\n');

  for (const pattern of BANNED_CLAIMS) {
    const hit = prose.match(pattern);
    if (hit) {
      throw new Error(
        `comparisons: "${comparison.slug}" contains a forbidden speed claim: "${hit[0]}". See the note in src/data/site.ts.`
      );
    }
  }
}
