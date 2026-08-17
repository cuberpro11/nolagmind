/**
 * The colon commands that turn the search bar into a command palette.
 * Prefixes and aliases mirror `note-app/src/utils/searchBarCommandPrefix.ts`.
 *
 * `demo` drives the search overlay mockup. The result shapes here are not
 * invented for the site — each one mirrors how that command actually renders
 * in `note-app/src/components/SearchModal.tsx`, which is why they differ:
 *   t:  / so: note name, folder pill on the right
 *   s:      setting label, "Category › Sub" beneath, current value on the right
 *   k:      the key combo is the MAIN line, its description beneath, category pill
 *   v:      vault name with an inline accent badge on the active one, path beneath
 *   g:      a note header, then one row per matching line
 *   b:      selected rows become chips in the preview strip above
 *
 * No blurb or hint may cite a timing figure — see the note in `site.ts`.
 */
export interface CommandResult {
  /** Main line. For `k:` this is the key combo, not the description. */
  title: string;
  /** Second line, rendered small and muted under the title. */
  sub?: string;
  /** Right-hand pill: a folder, a category, or a setting's current value. */
  badge?: string;
  /** Note-type icon, matching `NoteListItemIcon.tsx` in the app. */
  icon?: 'markdown' | 'mindmap' | 'board' | 'daily' | 'settings' | 'keyboard' | 'vault';
  /** `g:` only — the matching lines listed under a note header. */
  matches?: string[];
  /** `v:` only — draws the inline accent "current" badge. */
  current?: boolean;
  /** `b:` only — the row is part of the pending selection. */
  selected?: boolean;
  /** A row that creates something: accent left border, italic accent name. */
  create?: boolean;
  /**
   * The longest query, in characters, that this row still matches. Rows
   * without one never drop out. Only the hero's plain-search beat uses it:
   * it types past these lengths so the list empties down to the create row.
   */
  holds?: number;
}

/** One panel of results in the ⌘O overlay, keyed by `kind`. */
export interface SearchDemo {
  kind: string;
  demo: {
    typed: string;
    hint: string;
    /**
     * The "Searching for:" strip the app draws under the input once a query
     * parses — currently only tag queries do.
     */
    preview?: {
      label: string;
      parts: Array<{ type: 'tag' | 'op'; text: string }>;
    };
    results: CommandResult[];
  };
}

export interface ColonCommand extends SearchDemo {
  prefix: string;
  alias: string;
  label: string;
  /** One sentence, written to stand alone in search results and AI answers. */
  blurb: string;
}

export const colonCommands: ColonCommand[] = [
  {
    kind: 'tag',
    prefix: 'tag:',
    alias: 't:',
    label: 'Filter by tag',
    blurb: 'Filter by tag, and combine tags with and / or. The query reads exactly as it works.',
    demo: {
      typed: 't: gym or strong',
      hint: 'combine tags with and / or',
      preview: {
        label: 'Searching for:',
        parts: [
          { type: 'tag', text: 'gym' },
          { type: 'op', text: 'or' },
          { type: 'tag', text: 'strong' },
        ],
      },
      results: [
        { title: 'Push day — week 12', badge: 'fitness/logs', icon: 'markdown' },
        { title: 'Deadlift form cues', badge: 'fitness', icon: 'markdown' },
        { title: 'Training split', badge: 'fitness', icon: 'mindmap' },
        { title: 'Protein targets', badge: 'nutrition', icon: 'markdown' },
      ],
    },
  },
  {
    kind: 'settings',
    prefix: 'settings:',
    alias: 's:',
    label: 'Jump to a setting',
    blurb: 'Jump to any setting by name, without remembering which pane it lives in.',
    demo: {
      typed: 's: theme',
      hint: 'change it without leaving the bar',
      results: [
        { title: 'Theme', sub: 'Appearance › Colors', badge: 'Ocean', icon: 'settings' },
        { title: 'Editor width', sub: 'Appearance › Editor', badge: '80px', icon: 'settings' },
        { title: 'Show word counter', sub: 'Editor › Status', badge: 'On', icon: 'settings' },
        { title: 'Daily note folder', sub: 'Daily notes', badge: 'daily/', icon: 'settings' },
      ],
    },
  },
  {
    kind: 'keyboard',
    prefix: 'keyboard:',
    alias: 'k:',
    label: 'Search every shortcut',
    blurb: '',
    demo: {
      typed: 'k: split',
      hint: 'the cheatsheet, searchable',
      results: [
        {
          title: 'Cmd+/',
          sub: 'Split pane vertically',
          badge: 'Keyboard shortcut',
          icon: 'keyboard',
        },
        {
          title: 'Shift+Cmd+/',
          sub: 'Split pane horizontally',
          badge: 'Keyboard shortcut',
          icon: 'keyboard',
        },
        {
          title: 'Ctrl+Tab',
          sub: 'Cycle focus between panes',
          badge: 'Keyboard shortcut',
          icon: 'keyboard',
        },
        { title: 'Cmd+W', sub: 'Close focused pane', badge: 'Keyboard shortcut', icon: 'keyboard' },
      ],
    },
  },
  {
    kind: 'vault',
    prefix: 'vault:',
    alias: 'v:',
    label: 'Switch vaults',
    blurb: 'Switch, create, or delete a whole vault without leaving the keyboard.',
    demo: {
      typed: 'v:',
      hint: 'switch · create · delete',
      results: [
        { title: 'Personal', sub: '~/Notes/personal', current: true, icon: 'vault' },
        { title: 'Work', sub: '~/Notes/work', icon: 'vault' },
        { title: 'Research', sub: '~/Documents/research', icon: 'vault' },
        { title: 'New Vault', sub: 'pick any folder', create: true, icon: 'vault' },
      ],
    },
  },
  {
    kind: 'grep',
    prefix: 'grep:',
    alias: 'g:',
    label: 'Search inside notes',
    blurb: 'Search inside every note, not just titles, with each matching line shown.',
    demo: {
      typed: 'g: rayon',
      hint: 'searches content, not titles',
      results: [
        {
          title: 'Rust notes',
          badge: 'reference',
          icon: 'markdown',
          matches: [
            'fans the file reads across every core with rayon',
            'rayon handles the thread pool for us',
          ],
        },
        {
          title: 'Perf journal',
          badge: 'daily',
          icon: 'daily',
          matches: ['swapped the loop for rayon and stopped thinking about it'],
        },
        {
          title: 'Reading list',
          badge: 'inbox',
          icon: 'markdown',
          matches: ['the rayon docs, chapter 4 — work stealing'],
        },
      ],
    },
  },
  {
    kind: 'sort',
    prefix: 'sort:',
    alias: 'so:',
    label: 'Browse and sort',
    blurb: 'Browse by folder, note type, or any property you have defined yourself.',
    demo: {
      typed: 'so: folder projects',
      hint: 'folder · type · daily · any property',
      results: [
        { title: 'Astro site rebuild', badge: 'projects', icon: 'markdown' },
        { title: 'Q3 roadmap', badge: 'projects', icon: 'board' },
        { title: 'Architecture sketch', badge: 'projects', icon: 'mindmap' },
        { title: 'Launch checklist', badge: 'projects', icon: 'markdown' },
      ],
    },
  },
  {
    kind: 'batch',
    prefix: 'batch:',
    alias: 'b:',
    label: 'Bulk move or delete',
    blurb: 'Select many notes at once, then move or delete the whole set with Cmd+Enter.',
    demo: {
      typed: 'b: draft',
      hint: 'select many, then Cmd+Enter',
      preview: {
        label: 'Selected:',
        parts: [
          { type: 'tag', text: 'Draft — newsletter 12' },
          { type: 'tag', text: 'Draft — talk outline' },
        ],
      },
      results: [
        { title: 'Draft — newsletter 12', badge: 'inbox', icon: 'markdown', selected: true },
        { title: 'Draft — talk outline', badge: 'inbox', icon: 'markdown', selected: true },
        { title: 'Draft — changelog copy', badge: 'inbox', icon: 'markdown' },
        { title: 'Draft — pricing page', badge: 'inbox', icon: 'markdown' },
      ],
    },
  },
];

/**
 * The plain search — no colon, just a title. It is what the bar does before
 * you reach for a command, and it is where the hero loop starts: a name the
 * vault does not have, which turns the top row into a create row
 * (`shouldShowCreateOption` in `SearchModal.tsx`).
 *
 * It is deliberately not in `colonCommands` — there are seven of those, the
 * site says so, and this is not one of them.
 */
export const plainSearch: SearchDemo = {
  kind: 'create',
  demo: {
    typed: 'Week 13 plan',
    hint: 'no note by that name — Enter makes it',
    results: [
      // `create` prefixes the row with "Create", so the title carries the rest
      // of the app's label: Create note "Week 13 plan".
      { title: 'note "Week 13 plan"', create: true, icon: 'markdown' },
      { title: 'Push day — week 12', badge: 'fitness/logs', icon: 'markdown', holds: 6 },
      { title: 'Deload — week 12', badge: 'fitness/logs', icon: 'markdown', holds: 4 },
    ],
  },
};

/** Every panel the ⌘O overlay renders: the colon commands, plus plain search. */
export const searchPanels: SearchDemo[] = [...colonCommands, plainSearch];

/**
 * Built-in slash commands, from `note-app/src/components/SlashCommandAutocomplete.tsx`.
 * `description` is that file's literal string — the menu mockup shows what the
 * app shows. The extra behaviour noted in `detail` is verified too: `/date` has
 * four formats (`DateFormat` in `utils/dateTimeUtils.ts`) and `/table` stores
 * the size you type (`tableSizeStore.addSize`).
 */
export const slashCommands = [
  { name: '/time', description: 'Insert current time', detail: null },
  { name: '/date', description: 'Insert current date', detail: 'in any of four formats' },
  { name: '/table', description: 'Insert table', detail: 'type a size like 4x7; it remembers it' },
];
