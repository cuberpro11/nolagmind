import { Cancellable, prefersReducedMotion, runSequence, whileVisible } from './motion';

/**
 * Three blank custom templates, used one after another from an empty note: type
 * the name, the menu narrows and highlights it, Enter drops the snippet in as
 * plain note text right where the cursor was, then Enter again starts a new
 * line for the next one. The editor pane stays fixed height and scrolls as
 * templates land — same as the note app.
 *
 * The filtering mirrors the app: `SlashCommandAutocomplete` matches on prefix
 * (`startsWith`), not fuzzily.
 */

interface Block {
  root: HTMLElement;
  command: string;
  typedLine: HTMLElement;
  typedText: HTMLElement;
  menu: HTMLElement;
  rows: HTMLElement[];
  output: HTMLElement;
}

export function initSlashDemo(): void {
  const root = document.querySelector<HTMLElement>('[data-slash-section]');
  if (!root) return;

  const dateEl = root.querySelector<HTMLElement>('[data-slash-date]');
  const editor = root.querySelector<HTMLElement>('.sc__editor');
  if (!dateEl || !editor) return;

  const blocks: Block[] = Array.from(root.querySelectorAll<HTMLElement>('[data-command]'))
    .map((el) => {
      const typedLine = el.querySelector<HTMLElement>('[data-cmd-typed]');
      const typedText = el.querySelector<HTMLElement>('[data-cmd-typed-text]');
      const menu = el.querySelector<HTMLElement>('[data-cmd-menu]');
      const output = el.querySelector<HTMLElement>('[data-cmd-output]');
      const rows = Array.from(el.querySelectorAll<HTMLElement>('[data-cmd-row]'));
      const command = el.dataset.command;
      if (!typedLine || !typedText || !menu || !output || !command) return null;
      return { root: el, command, typedLine, typedText, menu, rows, output };
    })
    .filter((b): b is Block => b !== null);

  if (blocks.length === 0) return;

  // Reduced motion sees the end state: three commands already used.
  if (prefersReducedMotion()) {
    showFinished(dateEl, editor, blocks);
    return;
  }

  let token: Cancellable | null = null;

  whileVisible(
    root,
    () => {
      token = runSequence((t) => loop(t, dateEl, editor, blocks));
    },
    () => {
      token?.cancel();
      token = null;
    },
    { threshold: 0.4 }
  );
}

function scrollToBottom(editor: HTMLElement): void {
  editor.scrollTop = editor.scrollHeight;
}

function showFinished(dateEl: HTMLElement, editor: HTMLElement, blocks: Block[]): void {
  dateEl.textContent = '## Tuesday';
  for (const b of blocks) {
    b.typedLine.hidden = true;
    conceal(b.menu);
    b.output.hidden = false;
    b.output.setAttribute('data-open', '');
  }
  scrollToBottom(editor);
}

function clearNote(editor: HTMLElement, blocks: Block[]): void {
  for (const b of blocks) {
    b.typedLine.hidden = true;
    conceal(b.menu);
    b.output.removeAttribute('data-open');
    b.output.hidden = true;
    b.typedText.textContent = '';
  }
  editor.scrollTop = 0;
}

/** Reveal an element that toggles visibility with the `hidden` attribute,
 *  giving the browser a frame to register the pre-open state so the
 *  opacity/transform transition actually runs. */
function reveal(el: HTMLElement): void {
  el.hidden = false;
  requestAnimationFrame(() => el.setAttribute('data-open', ''));
}

function conceal(el: HTMLElement): void {
  el.removeAttribute('data-open');
  el.hidden = true;
}

/** Show only the rows whose command name starts with what has been typed. */
function filterRows(block: Block, query: string): void {
  let matched = 0;
  for (const row of block.rows) {
    const name = row.dataset.cmdRow ?? '';
    const hit = name.startsWith(query);
    row.hidden = !hit;
    row.classList.toggle('is-selected', hit && matched++ === 0);
  }
}

/** Type a slash command one character at a time, narrowing the menu as it goes. */
async function typeQuery(
  t: Cancellable,
  block: Block,
  editor: HTMLElement
): Promise<void> {
  for (let i = 1; i <= block.command.length; i++) {
    const query = block.command.slice(0, i);
    block.typedText.textContent = query;
    if (i === 1) {
      reveal(block.menu);
      requestAnimationFrame(() => scrollToBottom(editor));
    }
    filterRows(block, query);
    await t.wait(70);
  }
}

async function loop(
  t: Cancellable,
  dateEl: HTMLElement,
  editor: HTMLElement,
  blocks: Block[]
): Promise<void> {
  for (;;) {
    // Start empty, then type each command in turn.
    dateEl.textContent = '## Tuesday';
    clearNote(editor, blocks);
    await t.wait(500);

    for (const b of blocks) {
      b.typedLine.hidden = false;
      scrollToBottom(editor);
      await t.wait(350);
      await typeQuery(t, b, editor);
      await t.wait(850);

      // Select it: the menu closes, the snippet lands as plain note text.
      conceal(b.menu);
      b.typedLine.hidden = true;
      await t.wait(120);
      reveal(b.output);
      // Wait a frame so layout includes the newly revealed output, then pin
      // the caret end in view — earlier lines scroll off the top.
      requestAnimationFrame(() => scrollToBottom(editor));
      await t.wait(650);
    }

    // Hold the finished note, then clear and loop.
    await t.wait(2400);
    for (const b of blocks) {
      b.output.removeAttribute('data-open');
    }
    await t.wait(350);
    clearNote(editor, blocks);
    await t.wait(400);
  }
}
