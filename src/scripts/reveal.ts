import { prefersReducedMotion } from './motion';

/**
 * Reveal-on-scroll for anything marked `data-reveal`.
 *
 * Elements are hidden by CSS and released by adding `data-revealed`. If this
 * script never runs, the `html.no-js` rule in global.css keeps everything
 * visible — content is never dependent on JavaScript.
 */
export function initReveal(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (targets.length === 0) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.setAttribute('data-revealed', ''));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
  );

  targets.forEach((el) => {
    // Stagger siblings that opt in, so rows cascade instead of popping at once.
    const stagger = el.parentElement?.getAttribute('data-reveal-stagger');
    if (stagger) {
      const index = Array.from(el.parentElement!.children).indexOf(el);
      el.style.setProperty('--reveal-delay', `${index * Number(stagger)}ms`);
    }
    io.observe(el);
  });
}
