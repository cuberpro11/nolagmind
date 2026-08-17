import { Cancellable, prefersReducedMotion, runSequence, whileVisible } from './motion';
import { beginNarrowing, endNarrowing, narrowByLength, revealNarrowed } from './search-narrow';

/**
 * The hero loop. One continuous run through the app, told in its own
 * shortcuts, ending on the frame it started from so it repeats without a cut:
 *
 *   ⌘O for a note that does not exist  →  Create note "Week 13 plan"
 *   /date, then a line of writing
 *   [[Deload week]] — another note that does not exist, made from the [[ menu
 *   ⇧⌘⏎ on that link                   →  it opens in a split
 *   ⌘W, then ⌘O and `t: gym or strong` →  back to the note frame one showed
 *
 * Nothing here is a screenshot: the panes, the palette and both caret menus are
 * the same markup the rest of the page uses, and the loop only moves text and
 * attributes around. Everything it says also exists as static text elsewhere
 * on the page, so the animation carries no information of its own.
 */

/** The note the loop opens on, and returns to. */
const HOME_NOTE = 'Deadlift form cues';

/** The note it creates. Must match `plainSearch.demo.typed` in data/commands. */
const NEW_NOTE = 'Week 13 plan';

/** And the one it creates a second time, from inside a [[wikilink]]. */
const LINKED_NOTE = 'Deload week';

/** The tag query the last beat runs, and the row it lands on: HOME_NOTE. */
const TAG_QUERY = 't: gym or strong';
const TAG_ROW = 1;

export function initHeroDemo(): void {
  const root = document.querySelector<HTMLElement>('[data-hero-demo]');
  if (!root) return;

  const overlay = root.querySelector<HTMLElement>('[data-search-overlay]');
  const query = root.querySelector<HTMLElement>('[data-search-query]');
  const notePane = root.querySelector<HTMLElement>('.hero__pane--note');
  const draftPane = root.querySelector<HTMLElement>('.hero__pane--draft');
  if (!overlay || !query || !notePane || !draftPane) return;

  const date = draftPane.querySelector<HTMLElement>('[data-draft-line="date"]');
  const body = draftPane.querySelector<HTMLElement>('[data-draft-line="body"]');
  const link = draftPane.querySelector<HTMLElement>('[data-draft-line="link"]');
  const lead = draftPane.querySelector<HTMLElement>('[data-draft-lead]');
  const wikilink = draftPane.querySelector<HTMLElement>('[data-draft-wikilink]');
  const caret = draftPane.querySelector<HTMLElement>('[data-draft-caret]');
  const slashMenu = draftPane.querySelector<HTMLElement>('[data-draft-menu="slash"]');
  const linkMenu = draftPane.querySelector<HTMLElement>('[data-draft-menu="link"]');
  if (!date || !body || !link || !lead || !wikilink || !caret || !slashMenu || !linkMenu) return;

  const parts: Parts = {
    overlay,
    query,
    hint: root.querySelector<HTMLElement>('[data-search-hint]'),
    keyHint: root.querySelector<HTMLElement>('[data-key-hint]'),
    notePane,
    draftPane,
    splitWrap: root.querySelector<HTMLElement>('[data-hero-split]'),
    placeholder: draftPane.querySelector<HTMLElement>('[data-draft-placeholder]'),
    chars: draftPane.querySelector<HTMLElement>('[data-count="chars"]'),
    words: draftPane.querySelector<HTMLElement>('[data-count="words"]'),
    sidebarRows: Array.from(root.querySelectorAll<HTMLElement>('[data-sb-row]')),
    lines: { date, body, link },
    lead,
    wikilink,
    caret,
    slashMenu,
    linkMenu,
    // The note's finished text lives in the markup, not here — read it once,
    // so the demo can never drift from what a no-JS visitor is served.
    text: {
      body: body.textContent ?? '',
      lead: lead.textContent ?? '',
      link: wikilink.textContent ?? '',
    },
  };

  // Reduced motion gets the static frame: the note open, nothing moving. That
  // is what the markup already renders, so there is nothing to undo.
  if (prefersReducedMotion()) return;

  let token: Cancellable | null = null;

  whileVisible(
    root,
    () => {
      token = runSequence((t) => loop(t, parts));
    },
    () => {
      token?.cancel();
      token = null;
    },
    { threshold: 0.25 }
  );
}

interface Parts {
  overlay: HTMLElement;
  query: HTMLElement;
  hint: HTMLElement | null;
  keyHint: HTMLElement | null;
  notePane: HTMLElement;
  draftPane: HTMLElement;
  splitWrap: HTMLElement | null;
  placeholder: HTMLElement | null;
  chars: HTMLElement | null;
  words: HTMLElement | null;
  sidebarRows: HTMLElement[];
  lines: { date: HTMLElement; body: HTMLElement; link: HTMLElement };
  lead: HTMLElement;
  wikilink: HTMLElement;
  caret: HTMLElement;
  slashMenu: HTMLElement;
  linkMenu: HTMLElement;
  text: { body: string; lead: string; link: string };
}

async function loop(t: Cancellable, p: Parts): Promise<void> {
  const createRows = rowsIn(p.overlay, 'create');
  const tagRows = rowsIn(p.overlay, 'tag');

  for (;;) {
    rest(p, createRows, tagRows);
    await t.wait(1300);

    // 1. ⌘O, and a name the vault does not have. The loose matches the first
    // few letters turn up drop away as the name gets longer, until the only
    // row left is the one that makes it.
    flashKey(p.keyHint, '⌘O');
    openOverlay(p, 'create');
    beginNarrowing(p.overlay, 'create');
    await t.wait(420);
    await type(t, p.query, NEW_NOTE, 62, (i) => narrowByLength(createRows, i));
    showHint(p, 'create');
    await t.wait(1300);

    // 2. ⏎ creates it and opens it: an empty note, and a new row in the tree.
    flashKey(p.keyHint, '⏎');
    closeOverlay(p);
    openDraft(p);
    await t.wait(750);

    // 3. `/` opens the command menu, `date` narrows it to one row, ⏎ writes
    // today's date in — the app's long format, resolved on the client so the
    // page is not still showing the day it was built.
    p.caret.classList.add('is-live');
    p.placeholder?.setAttribute('hidden', '');
    p.lines.date.hidden = false;
    await typeInto(t, p, p.lines.date, '/date', 80, (typed) => {
      p.slashMenu.hidden = false;
      filterSlash(p.slashMenu, typed);
    });
    await t.wait(900);
    flashKey(p.keyHint, '⏎');
    p.slashMenu.hidden = true;
    p.lines.date.textContent = longDate();
    p.lines.date.append(p.caret);
    updateCount(p);
    await t.wait(700);

    // 4. A line of actual writing, so the note is a note.
    p.lines.body.hidden = false;
    await typeInto(t, p, p.lines.body, p.text.body, 40);
    await t.wait(650);

    // 5. `[[` opens the link menu. The name typed into it belongs to no note
    // either, so the same thing happens one level down: the matches thin out
    // and the create row at the bottom takes the selection.
    p.lines.link.hidden = false;
    await typeInto(t, p, p.lead, p.text.lead, 40);
    const bracketed = `${p.text.lead}[[`;
    await typeInto(t, p, p.lead, `${bracketed}${p.text.link}`, 52, (typed) => {
      p.linkMenu.hidden = false;
      filterLinks(p.linkMenu, typed.length - bracketed.length);
    });
    await t.wait(900);

    // ⏎ takes the create row: the note exists now — it is in the tree, and
    // the raw brackets have become the link chip.
    flashKey(p.keyHint, '⏎');
    p.linkMenu.hidden = true;
    p.lead.textContent = p.text.lead;
    p.wikilink.hidden = false;
    treeRow(p, LINKED_NOTE)?.removeAttribute('hidden');
    p.lines.link.append(p.caret);
    updateCount(p);
    await t.wait(1000);

    // 6. ⇧⌘⏎ on the link opens it beside the note instead of in place.
    // Skipped on narrow viewports, where EditorPane hides the second pane.
    if (p.splitWrap && window.matchMedia('(min-width: 781px)').matches) {
      p.wikilink.classList.add('is-lit');
      flashKey(p.keyHint, '⇧⌘⏎');
      await t.wait(300);
      p.splitWrap.setAttribute('data-open', '');
      // The tree follows the focused pane, so the note in the split is the
      // one highlighted while it has focus.
      setActiveRow(p, LINKED_NOTE);
      await t.wait(2400);

      flashKey(p.keyHint, '⌘W');
      p.splitWrap.removeAttribute('data-open');
      p.wikilink.classList.remove('is-lit');
      setActiveRow(p, NEW_NOTE);
      await t.wait(700);
    }

    // 7. And back: one tag query finds the note this all started from, two
    // notes ago, and opening it leaves the window exactly as frame one had it.
    p.caret.classList.remove('is-live');
    flashKey(p.keyHint, '⌘O');
    openOverlay(p, 'tag');
    beginNarrowing(p.overlay, 'tag');
    await t.wait(420);
    await type(t, p.query, TAG_QUERY, 58, (i, total) => revealNarrowed(tagRows, i / total));
    showHint(p, 'tag');
    await t.wait(900);

    flashKey(p.keyHint, '↓');
    select(tagRows, TAG_ROW);
    await t.wait(950);

    flashKey(p.keyHint, '⏎');
    closeOverlay(p);
    openHome(p);
    await t.wait(900);
  }
}

/* --- State ------------------------------------------------------------- */

/** The frame the loop opens and closes on, and the one the markup renders. */
function rest(p: Parts, createRows: HTMLElement[], tagRows: HTMLElement[]): void {
  closeOverlay(p);
  p.query.textContent = '';
  if (p.hint) p.hint.textContent = '';
  // Both panels go back to every row visible — which is what the markup
  // ships, and what a run cancelled mid-query would otherwise leave behind.
  endNarrowing(createRows);
  endNarrowing(tagRows);
  select(tagRows, 0);

  p.splitWrap?.removeAttribute('data-open');
  openHome(p);

  // Wind the new note back to the moment before it was written.
  p.lines.date.textContent = '';
  p.lines.body.textContent = '';
  p.lead.textContent = p.text.lead;
  for (const line of Object.values(p.lines)) line.hidden = true;
  p.wikilink.hidden = true;
  p.wikilink.classList.remove('is-lit');
  p.placeholder?.removeAttribute('hidden');
  p.caret.classList.remove('is-live');
  p.lines.link.append(p.caret);
  p.slashMenu.hidden = true;
  p.linkMenu.hidden = true;
  updateCount(p);
}

function openOverlay(p: Parts, kind: string): void {
  p.overlay.setAttribute('data-open', '');
  p.overlay.setAttribute('data-active-command', kind);
  p.query.textContent = '';
  if (p.hint) p.hint.textContent = '';
}

function closeOverlay(p: Parts): void {
  p.overlay.removeAttribute('data-open');
}

/** The hint under the palette's input labels what the query just did. */
function showHint(p: Parts, kind: string): void {
  if (!p.hint) return;
  const panel = p.overlay.querySelector<HTMLElement>(`[data-command-panel="${kind}"]`);
  p.hint.textContent = panel?.dataset.hint ?? '';
}

/** Swap the open note for the one just created, in the pane and in the tree. */
function openDraft(p: Parts): void {
  p.notePane.setAttribute('data-hidden', '');
  p.draftPane.removeAttribute('data-hidden');
  treeRow(p, NEW_NOTE)?.removeAttribute('hidden');
  setActiveRow(p, NEW_NOTE);
}

/**
 * And back to the note the loop began on. Both created notes leave the tree in
 * the same frame the pane swaps, which is the one liberty the loop takes: a
 * real vault would keep them, and kept rows would still be there when the
 * sequence starts over.
 */
function openHome(p: Parts): void {
  p.draftPane.setAttribute('data-hidden', '');
  p.notePane.removeAttribute('data-hidden');
  treeRow(p, NEW_NOTE)?.setAttribute('hidden', '');
  treeRow(p, LINKED_NOTE)?.setAttribute('hidden', '');
  setActiveRow(p, HOME_NOTE);
}

const treeRow = (p: Parts, name: string): HTMLElement | undefined =>
  p.sidebarRows.find((row) => row.dataset.sbRow === name);

function setActiveRow(p: Parts, name: string): void {
  for (const row of p.sidebarRows) {
    row.classList.toggle('is-active', row.dataset.sbRow === name);
  }
}

/** Word and character counts for whatever is currently on the page. */
function updateCount(p: Parts): void {
  const text = Object.values(p.lines)
    .filter((line) => !line.hidden)
    .map((line) => line.textContent ?? '')
    .join(' ')
    .trim();
  if (p.chars) p.chars.textContent = String(text.length);
  if (p.words) p.words.textContent = String(text ? text.split(/\s+/).length : 0);
}

/** What `/date` inserts: `formatCurrentDate`'s default "long" format. */
function longDate(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/* --- Palette rows ------------------------------------------------------- */

const rowsIn = (overlay: HTMLElement, kind: string): HTMLElement[] =>
  Array.from(overlay.querySelectorAll<HTMLElement>(`[data-command-panel="${kind}"] .ov__item`));

function select(rows: HTMLElement[], index: number): void {
  rows.forEach((row, i) => row.classList.toggle('is-selected', i === index));
}

/* --- Caret menus -------------------------------------------------------- */

/** Prefix matching on the command name, exactly as the app's menu does. */
function filterSlash(menu: HTMLElement, typed: string): void {
  const rows = Array.from(menu.querySelectorAll<HTMLElement>('[data-menu-row]'));
  let taken = false;
  for (const row of rows) {
    const hit = (row.dataset.menuRow ?? '').startsWith(typed);
    row.hidden = !hit;
    row.classList.toggle('is-selected', hit && !taken);
    taken ||= hit;
  }
}

/**
 * The `[[` menu: notes still matching the typed name, then the create row the
 * app always appends at the bottom — which takes the selection once nothing
 * above it is left, and here nothing is.
 */
function filterLinks(menu: HTMLElement, length: number): void {
  const rows = Array.from(menu.querySelectorAll<HTMLElement>('[data-menu-row]'));
  let taken = false;
  for (const row of rows) {
    const holds = Number(row.dataset.holds);
    const hit = !Number.isFinite(holds) || length <= holds;
    row.hidden = !hit;
    row.classList.toggle('is-selected', hit && !taken);
    taken ||= hit;
  }
  menu.querySelector('[data-menu-create]')?.classList.toggle('is-selected', !taken);
}

/* --- Typing ------------------------------------------------------------- */

async function type(
  t: Cancellable,
  el: HTMLElement,
  text: string,
  speed: number,
  onChar?: (i: number, total: number) => void
): Promise<void> {
  for (let i = 1; i <= text.length; i++) {
    el.textContent = text.slice(0, i);
    onChar?.(i, text.length);
    // Vary the cadence so it reads like a person, not a teleprinter.
    await t.wait(speed + (Math.random() * speed) / 1.6);
  }
}

/**
 * Type into the note itself, keeping the caret pinned to the end of the text
 * and the word counter honest. Setting `textContent` drops the caret out of
 * the line, so it goes back after every keystroke.
 *
 * Text already on the line is kept and typed on from — that is how the
 * wikilink beat adds `[[…` to a sentence it has just written.
 */
async function typeInto(
  t: Cancellable,
  p: Parts,
  el: HTMLElement,
  text: string,
  speed: number,
  onChar?: (typed: string) => void
): Promise<void> {
  const already = el.textContent ?? '';
  const from = text.startsWith(already) ? already.length : 0;

  for (let i = from + 1; i <= text.length; i++) {
    const typed = text.slice(0, i);
    el.textContent = typed;
    el.append(p.caret);
    onChar?.(typed);
    updateCount(p);
    await t.wait(speed + (Math.random() * speed) / 1.6);
  }
}

/** Briefly light up the floating keycap indicator beside the window. */
function flashKey(el: HTMLElement | null, label: string): void {
  if (!el) return;
  el.textContent = label;
  el.setAttribute('data-flash', '');
  window.setTimeout(() => el.removeAttribute('data-flash'), 700);
}
