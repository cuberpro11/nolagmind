/**
 * Segmented control for the note-types section. Swaps which pane and which
 * description are visible. All content stays in the DOM either way.
 */
export function initNoteTypes(): void {
  const root = document.querySelector<HTMLElement>('[data-note-types]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLElement>('[data-view]'));
  const panes = Array.from(root.querySelectorAll<HTMLElement>('[data-pane]'));
  const descs = Array.from(root.querySelectorAll<HTMLElement>('[data-desc]'));
  if (tabs.length === 0) return;

  const select = (id: string) => {
    tabs.forEach((t) => {
      const on = t.dataset.view === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panes.forEach((p) => {
      p.hidden = p.dataset.pane !== id;
    });
    descs.forEach((d) => {
      d.hidden = d.dataset.desc !== id;
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => select(tab.dataset.view!));
  });

  root.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const current = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    if (current === -1 || !(e.target as HTMLElement).matches('[data-view]')) return;
    e.preventDefault();
    const next = (current + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    select(tabs[next]!.dataset.view!);
    tabs[next]!.focus();
  });
}
