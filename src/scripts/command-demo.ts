import { colonCommands } from '../data/commands';
import { Cancellable, prefersReducedMotion, runSequence, whileVisible } from './motion';
import { beginNarrowing, endNarrowing, revealNarrowed } from './search-narrow';

const TYPE_MS = 73;
const HOLD_MS = 1200;

/**
 * The command-bar demo: cycles through each colon command in the palette
 * mockup and highlights the matching row in the prose list below. Visitors
 * can click any row to skip straight to that command.
 */
export function initCommandDemo(): void {
  const root = document.querySelector<HTMLElement>('[data-command-section]');
  if (!root) return;

  const overlay = root.querySelector<HTMLElement>('[data-search-overlay]');
  const query = root.querySelector<HTMLElement>('[data-search-query]');
  const hint = root.querySelector<HTMLElement>('[data-search-hint]');
  const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-cmd-row]'));
  if (!overlay || !query || rows.length === 0) return;

  let index = 0;
  let loop: Cancellable | null = null;
  let playing = false;
  let currentNarrowRows: HTMLElement[] = [];

  const highlightRow = (i: number) => {
    rows.forEach((row, n) => {
      const active = n === i;
      row.toggleAttribute('data-active', active);
      row.setAttribute('aria-current', active ? 'true' : 'false');
      if (row instanceof HTMLButtonElement) {
        row.setAttribute('aria-pressed', String(active));
      }
    });
  };

  const showSnapshot = (i: number) => {
    const cmd = colonCommands[i];
    if (!cmd) return;
    index = i;
    highlightRow(i);

    endNarrowing(currentNarrowRows);
    currentNarrowRows = beginNarrowing(overlay, cmd.kind);
    revealNarrowed(currentNarrowRows, 1);

    overlay.setAttribute('data-active-command', cmd.kind);
    if (hint) hint.textContent = cmd.demo.hint;
    query.textContent = cmd.demo.typed;
  };

  const typeCommand = async (t: Cancellable, i: number) => {
    const cmd = colonCommands[i];
    if (!cmd) return;
    index = i;
    highlightRow(i);

    endNarrowing(currentNarrowRows);
    currentNarrowRows = [];

    const text = cmd.demo.typed;
    const trigger = cmd.alias;

    overlay.setAttribute('data-active-command', 'create');
    query.textContent = '';
    if (hint) hint.textContent = '';

    // Phase 1 — type the alias on plain search, one character at a time.
    for (let n = 1; n <= trigger.length; n++) {
      query.textContent = trigger.slice(0, n);
      await t.wait(TYPE_MS);
    }

    // Phase 2 — command mode kicks in; type the rest of the query.
    overlay.setAttribute('data-active-command', cmd.kind);
    if (hint) hint.textContent = cmd.demo.hint;
    currentNarrowRows = beginNarrowing(overlay, cmd.kind);

    const rest = text.slice(trigger.length);
    if (rest.length === 0) {
      revealNarrowed(currentNarrowRows, 1);
      return;
    }

    for (let n = 1; n <= rest.length; n++) {
      query.textContent = trigger + rest.slice(0, n);
      revealNarrowed(currentNarrowRows, n / rest.length);
      await t.wait(TYPE_MS);
    }
  };

  const jumpToCommand = (i: number) => {
    showSnapshot(i);
    if (prefersReducedMotion() || !playing) return;
    loop?.cancel();
    loop = runSequence(async (t) => {
      let step = i;
      for (;;) {
        await typeCommand(t, step);
        await t.wait(HOLD_MS);
        step = (step + 1) % colonCommands.length;
      }
    });
  };

  rows.forEach((row, i) => {
    row.addEventListener('click', () => jumpToCommand(i));
  });

  if (prefersReducedMotion()) {
    showSnapshot(0);
    return;
  }

  // Replace the static markup query with an empty bar — the loop types everything.
  overlay.setAttribute('data-active-command', 'create');
  query.textContent = '';
  if (hint) hint.textContent = '';

  whileVisible(
    root,
    () => {
      playing = true;
      loop?.cancel();
      loop = runSequence(async (t) => {
        for (;;) {
          await typeCommand(t, index);
          await t.wait(HOLD_MS);
          index = (index + 1) % colonCommands.length;
        }
      });
    },
    () => {
      playing = false;
      loop?.cancel();
      endNarrowing(currentNarrowRows);
    },
    { threshold: 0.35 }
  );
}
