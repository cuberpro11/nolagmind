import { prefersReducedMotion } from './motion';

/**
 * Subtle scroll-linked drift for hero background glows.
 * Homepage-only — init from Hero.astro.
 */
export function initHeroParallax(): void {
  const container = document.querySelector<HTMLElement>('.hero__glows');
  if (!container || prefersReducedMotion()) return;

  const glowA = container.querySelector<HTMLElement>('.hero__glow-a');
  const glowB = container.querySelector<HTMLElement>('.hero__glow-b');
  if (!glowA || !glowB) return;

  const update = () => {
    const y = window.scrollY;
    glowA.style.setProperty('--parallax-y', `${y * 0.08}px`);
    glowB.style.setProperty('--parallax-y', `${y * -0.05}px`);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}
