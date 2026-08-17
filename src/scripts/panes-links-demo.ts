import { Cancellable, prefersReducedMotion, runSequence, whileVisible } from './motion';

/**
 * One window, three beats, in order: one note, then ⌘/ opens the linked
 * note beside it; the graph, then a click lights a node and its 1-hop
 * neighbourhood; then rename one and watch the inbound wikilink rewrite.
 * The three step captions below highlight in sync, and visitors can click
 * any step to skip straight to it.
 */

const RENAME_FROM = 'Morning mobility';
const RENAME_TO = 'Warm-up routine';

type StepId = 'split' | 'graph' | 'rename';
const STEP_ORDER: StepId[] = ['split', 'graph', 'rename'];

/** Matches EditorPane hiding the secondary pane on narrow viewports. */
function canSplit(): boolean {
  return window.matchMedia('(min-width: 781px)').matches;
}

export function initPanesLinksDemo(): void {
  const root = document.querySelector<HTMLElement>('[data-panes-demo]');
  if (!root) return;

  const editorView = root.querySelector<HTMLElement>('[data-pl-view="editor"]');
  const graphView = root.querySelector<HTMLElement>('[data-pl-view="graph"]');
  const graph = root.querySelector<HTMLElement>('.gr');
  const deadliftLink = root.querySelector<HTMLElement>('[data-pl-pane="deadlift"] [data-note-link]');
  const mobilityTitle = root.querySelector<HTMLElement>('[data-pl-pane="mobility"] [data-note-title]');
  const nodeDeadlift = root.querySelector<HTMLElement>('[data-node="deadlift"]');
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-pl-step]'));
  const keyHint = root.querySelector<HTMLElement>('[data-pl-key]');

  if (!editorView || !graphView || !deadliftLink || !mobilityTitle) return;

  const setStep = (id: StepId) => {
    steps.forEach((s) => {
      const active = s.dataset.plStep === id;
      s.toggleAttribute('data-active', active);
      if (s instanceof HTMLButtonElement) {
        s.setAttribute('aria-pressed', String(active));
      }
    });
  };

  const parts: Parts = {
    editorView,
    graphView,
    graph,
    deadliftLink,
    mobilityTitle,
    nodeDeadlift,
    setStep,
    keyHint,
  };

  let token: Cancellable | null = null;
  let playing = false;

  const jumpToStep = (id: StepId) => {
    showStepSnapshot(parts, id, prefersReducedMotion());
    if (prefersReducedMotion() || !playing) return;
    token?.cancel();
    token = runSequence((t) => loop(t, parts, id));
  };

  steps.forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.plStep as StepId | undefined;
      if (id && STEP_ORDER.includes(id)) jumpToStep(id);
    });
  });

  if (prefersReducedMotion()) {
    showStepSnapshot(parts, 'split', true);
    return;
  }

  whileVisible(
    root,
    () => {
      playing = true;
      token?.cancel();
      token = runSequence((t) => loop(t, parts, 'split'));
    },
    () => {
      playing = false;
      token?.cancel();
      token = null;
    },
    { threshold: 0.35 }
  );
}

interface Parts {
  editorView: HTMLElement;
  graphView: HTMLElement;
  graph: HTMLElement | null;
  deadliftLink: HTMLElement;
  mobilityTitle: HTMLElement;
  nodeDeadlift: HTMLElement | null;
  setStep: (id: StepId) => void;
  keyHint: HTMLElement | null;
}

function resetTransient(p: Parts): void {
  p.deadliftLink.classList.remove('is-lit', 'is-renaming');
  p.mobilityTitle.classList.remove('is-selected', 'is-editing');
  p.editorView.removeAttribute('data-split');
  clearGraphFocus(p);
  if (p.keyHint) {
    p.keyHint.removeAttribute('data-flash');
    p.keyHint.textContent = '';
  }
}

function clearGraphFocus(p: Parts): void {
  p.graph?.removeAttribute('data-focus');
  p.graphView.querySelectorAll('.is-lit, .is-picked').forEach((el) => {
    el.classList.remove('is-lit', 'is-picked');
  });
}

/**
 * Light a node and every edge (and neighbour) one hop away — the same
 * neighbourhood highlight the graph view uses when you click a note.
 */
function focusNeighborhood(p: Parts, node: HTMLElement): void {
  const i = node.dataset.i;
  if (i == null) return;

  node.classList.add('is-picked', 'is-lit');

  p.graphView.querySelectorAll<SVGLineElement>('.gr__edges line').forEach((line) => {
    if (line.dataset.a !== i && line.dataset.b !== i) return;
    line.classList.add('is-lit');
    const other = line.dataset.a === i ? line.dataset.b : line.dataset.a;
    p.graphView.querySelector(`[data-i="${other}"]`)?.classList.add('is-lit');
  });

  p.graph?.setAttribute('data-focus', '');
}

/**
 * Resting visual for a step. `complete` is the finished frame (reduced
 * motion, and the state a click lands on before the beat replays from
 * the start). The animation path passes `false` so split starts as one
 * pane and the graph starts with nothing selected.
 */
function showStepSnapshot(p: Parts, id: StepId, complete = false): void {
  resetTransient(p);
  p.setStep(id);

  // Rename always starts from the original name; the beat itself types the
  // new one. Jumping to the step with the finished name made the type-in
  // look like a hard cut.
  p.mobilityTitle.textContent = RENAME_FROM;
  p.deadliftLink.textContent = RENAME_FROM;

  if (id === 'graph') {
    p.editorView.hidden = true;
    p.graphView.hidden = false;
    if (complete && p.nodeDeadlift) focusNeighborhood(p, p.nodeDeadlift);
  } else {
    p.graphView.hidden = true;
    p.editorView.hidden = false;
    // Split's finished frame, and every later editor beat, show both panes.
    if (id === 'rename' || complete) p.editorView.setAttribute('data-split', '');
  }
}

/** Briefly light up the floating keycap indicator beside the window. */
function flashKey(el: HTMLElement | null, label: string): void {
  if (!el) return;
  el.textContent = label;
  el.setAttribute('data-flash', '');
  window.setTimeout(() => el.removeAttribute('data-flash'), 700);
}

async function loop(t: Cancellable, p: Parts, startAt: StepId): Promise<void> {
  let startIdx = STEP_ORDER.indexOf(startAt);
  if (startIdx < 0) startIdx = 0;

  for (;;) {
    for (let i = startIdx; i < STEP_ORDER.length; i++) {
      await playStep(t, p, STEP_ORDER[i]);
      if (t.isCancelled) return;
    }
    startIdx = 0;
  }
}

async function playStep(t: Cancellable, p: Parts, id: StepId): Promise<void> {
  showStepSnapshot(p, id, false);

  if (id === 'split') {
    // Hold the single-pane frame so the split is a change, not the first
    // thing on screen.
    await t.wait(700);
    flashKey(p.keyHint, '⌘/');
    p.deadliftLink.classList.add('is-lit');
    await t.wait(280);
    if (canSplit()) p.editorView.setAttribute('data-split', '');
    await t.wait(1800);
    p.deadliftLink.classList.remove('is-lit');
    await t.wait(500);
    return;
  }

  if (id === 'graph') {
    flashKey(p.keyHint, '⌘G');
    // Nodes pop in over ~0.6s; wait until that settles before the click.
    await t.wait(900);
    if (p.nodeDeadlift) {
      p.nodeDeadlift.classList.add('is-picked', 'is-lit');
      await t.wait(220);
      focusNeighborhood(p, p.nodeDeadlift);
    }
    await t.wait(2400);
    return;
  }

  await t.wait(700);

  await rename(t, p, RENAME_FROM, RENAME_TO);
  await t.wait(900);

  await rename(t, p, RENAME_TO, RENAME_FROM);
  await t.wait(700);
}

/**
 * Select the title (accent wash over the glyphs), backspace the old name,
 * then type the new one with a caret — same beat as renaming in the app.
 * The inbound wikilink rewrites in lockstep.
 */
async function rename(
  t: Cancellable,
  p: Parts,
  from: string,
  to: string
): Promise<void> {
  p.mobilityTitle.textContent = from;
  p.deadliftLink.textContent = from;

  p.mobilityTitle.classList.add('is-selected');
  p.deadliftLink.classList.add('is-renaming');
  await t.wait(650);

  // First keystroke clears the selection and starts editing.
  p.mobilityTitle.classList.remove('is-selected');
  p.mobilityTitle.classList.add('is-editing');

  for (let i = from.length - 1; i >= 0; i--) {
    const slice = from.slice(0, i);
    p.mobilityTitle.textContent = slice;
    p.deadliftLink.textContent = slice;
    await t.wait(14 + Math.random() * 10);
  }

  await t.wait(100);

  for (let i = 1; i <= to.length; i++) {
    const slice = to.slice(0, i);
    p.mobilityTitle.textContent = slice;
    p.deadliftLink.textContent = slice;
    await t.wait(24 + Math.random() * 16);
  }

  await t.wait(280);
  p.mobilityTitle.classList.remove('is-editing');
  p.deadliftLink.classList.remove('is-renaming');
}
