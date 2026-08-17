/**
 * Progressive result reveal for the ⌘O palette demos (Hero, CommandBar).
 *
 * The results for a colon command are real, static HTML — see
 * `SearchOverlay.astro`. This only toggles `data-narrowing` on each row so
 * that, while a query is being typed, rows reveal one by one instead of
 * popping in as a finished list — the palette narrowing as you type, not a
 * screenshot swap. Default (no JS, reduced motion) is every row visible.
 */
export function beginNarrowing(overlay: HTMLElement, kind: string): HTMLElement[] {
  const items = Array.from(
    overlay.querySelectorAll<HTMLElement>(`[data-command-panel="${kind}"] .ov__item`)
  );
  items.forEach((item) => item.setAttribute('data-narrowing', ''));
  return items;
}

/** Reveal the first `fraction` (0–1) of the row set, in order. */
export function revealNarrowed(items: HTMLElement[], fraction: number): void {
  if (items.length === 0) return;
  const count = Math.max(1, Math.ceil(fraction * items.length));
  items.forEach((item, i) => {
    if (i < count) item.removeAttribute('data-narrowing');
  });
}

/**
 * The other direction: hide the rows a growing query has outgrown. A row's
 * `data-holds` is the longest query it still matches, so the list thins out as
 * the name gets longer — a search for a note that turns out not to exist,
 * ending on nothing but the create row (which carries no `data-holds`).
 */
export function narrowByLength(items: HTMLElement[], length: number): void {
  for (const item of items) {
    const holds = Number(item.dataset.holds);
    // Dropped rows leave the list rather than fading in place: a row that no
    // longer matches is gone, and the ones under it move up.
    item.toggleAttribute('data-dropped', Number.isFinite(holds) && length > holds);
    item.removeAttribute('data-narrowing');
  }
}

export function endNarrowing(items: HTMLElement[]): void {
  items.forEach((item) => {
    item.removeAttribute('data-narrowing');
    item.removeAttribute('data-dropped');
  });
}
