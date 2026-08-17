import { prefersReducedMotion } from './motion';

/** Snappy, but long enough that the panel doesn’t pop. */
const DURATION = 200;
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

const animations = new WeakMap<HTMLDetailsElement, Animation>();
const collapsing = new WeakSet<HTMLDetailsElement>();

/**
 * Animate native <details> open/close so the rest of the list doesn’t jump.
 * Without this, the UA snaps height (and named groups snap the previous item
 * shut). Reduced motion and no-JS keep the unadorned native toggle.
 */
export function initFaq(): void {
  document.querySelectorAll<HTMLElement>('.faq__list').forEach(bindList);
}

function bindList(list: HTMLElement): void {
  const items = [...list.querySelectorAll<HTMLDetailsElement>(':scope > details')];

  for (const details of items) {
    const summary = details.querySelector('summary');
    if (!summary) continue;

    summary.addEventListener('click', (event) => {
      if (prefersReducedMotion()) return;

      event.preventDefault();

      const opening = collapsing.has(details) || !details.open;
      if (opening) {
        for (const other of items) {
          if (other !== details && other.open && !collapsing.has(other)) {
            void collapse(other);
          }
        }
        void expand(details);
      } else {
        void collapse(details);
      }
    });
  }
}

function panelOf(details: HTMLDetailsElement): HTMLElement | null {
  return details.querySelector('.faq__panel');
}

function expand(details: HTMLDetailsElement): Promise<void> {
  const panel = panelOf(details);
  const from = panel?.getBoundingClientRect().height ?? 0;

  collapsing.delete(details);
  details.classList.remove('is-collapsing');
  animations.get(details)?.cancel();
  details.open = true;

  if (!panel) return Promise.resolve();

  panel.style.overflow = 'hidden';
  panel.style.height = `${from}px`;
  const to = panel.scrollHeight;
  panel.offsetHeight;

  return run(details, panel, `${from}px`, `${to}px`, () => {
    panel.style.height = '';
    panel.style.overflow = '';
  });
}

function collapse(details: HTMLDetailsElement): Promise<void> {
  const panel = panelOf(details);
  if (!panel) {
    details.open = false;
    return Promise.resolve();
  }

  const from = panel.getBoundingClientRect().height;
  collapsing.add(details);
  details.classList.add('is-collapsing');
  animations.get(details)?.cancel();

  panel.style.overflow = 'hidden';
  panel.style.height = `${from}px`;

  return run(details, panel, `${from}px`, '0px', () => {
    details.open = false;
    collapsing.delete(details);
    details.classList.remove('is-collapsing');
    panel.style.height = '';
    panel.style.overflow = '';
  });
}

function run(
  details: HTMLDetailsElement,
  panel: HTMLElement,
  from: string,
  to: string,
  settle: () => void
): Promise<void> {
  const anim = panel.animate([{ height: from }, { height: to }], {
    duration: DURATION,
    easing: EASE,
    fill: 'forwards',
  });
  animations.set(details, anim);

  return anim.finished.then(
    () => {
      if (animations.get(details) !== anim) return;
      settle();
      anim.cancel();
      animations.delete(details);
    },
    () => {
      /* Superseded by a reverse or a sibling taking over. */
    }
  );
}
