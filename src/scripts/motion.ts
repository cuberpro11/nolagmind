/** Shared motion helpers. Every animated island funnels through these. */

/** True when the visitor has asked for reduced motion. Re-read on each call. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function onReducedMotionChange(fn: (reduced: boolean) => void): void {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', (e) => fn(e.matches));
}

/**
 * Run `enter` while the element is on screen and `exit` when it leaves, so no
 * animation burns CPU or battery off-screen.
 */
export function whileVisible(
  el: Element,
  enter: () => void,
  exit?: () => void,
  options: IntersectionObserverInit = { threshold: 0.15 }
): () => void {
  if (!('IntersectionObserver' in window)) {
    enter();
    return () => {};
  }

  let inside = false;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && !inside) {
        inside = true;
        enter();
      } else if (!entry.isIntersecting && inside) {
        inside = false;
        exit?.();
      }
    }
  }, options);

  io.observe(el);
  return () => io.disconnect();
}

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A cancellable async sequence. Animations are written as plain async
 * functions; the token lets `whileVisible`'s exit callback abort them mid-flight
 * so nothing keeps ticking after the section scrolls away.
 */
export class Cancellable {
  private cancelled = false;

  cancel(): void {
    this.cancelled = true;
  }

  get isCancelled(): boolean {
    return this.cancelled;
  }

  /** Sleep that rejects-as-noop once cancelled, unwinding the sequence. */
  async wait(ms: number): Promise<void> {
    await sleep(ms);
    if (this.cancelled) throw CANCELLED;
  }
}

export const CANCELLED = Symbol('cancelled');

/** Run an animation sequence, swallowing the cancellation signal. */
export function runSequence(fn: (token: Cancellable) => Promise<void>): Cancellable {
  const token = new Cancellable();
  fn(token).catch((err) => {
    if (err !== CANCELLED) throw err;
  });
  return token;
}
