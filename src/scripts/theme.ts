const STORAGE_KEY = 'nlm-theme-vars';
const STORAGE_ID_KEY = 'nlm-theme-id';

/**
 * Live theme switching.
 *
 * Every theme swatch carries its palette in `data-theme-vars` as JSON, so the
 * switch is one loop of `setProperty` on <html> — the same 11 variables the app
 * itself uses. That retints the page and the fake app window together, with no
 * re-render and no stylesheet swap.
 */
export function initThemeSwitcher(): void {
  const swatches = document.querySelectorAll<HTMLElement>('[data-theme-vars]');
  if (swatches.length === 0) return;

  const root = document.documentElement;
  const savedId = safeGet(STORAGE_ID_KEY);

  const apply = (el: HTMLElement, persist: boolean) => {
    let vars: Record<string, string>;
    try {
      vars = JSON.parse(el.dataset.themeVars!);
    } catch {
      return;
    }

    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
    }

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', vars['--bg-primary'] ?? '');

    // Reflect selection across every picker on the page.
    const id = el.dataset.themeId ?? '';
    document.querySelectorAll<HTMLElement>('[data-theme-vars]').forEach((other) => {
      const selected = other.dataset.themeId === id;
      other.setAttribute('aria-pressed', String(selected));
      other.toggleAttribute('data-active', selected);
    });

    if (persist) {
      safeSet(STORAGE_KEY, el.dataset.themeVars!);
      safeSet(STORAGE_ID_KEY, id);
    }
  };

  swatches.forEach((el) => {
    el.addEventListener('click', () => apply(el, true));
  });

  // Restore the persisted selection state. The colors themselves were already
  // applied by the inline pre-paint script in BaseLayout.
  if (savedId) {
    const match = document.querySelector<HTMLElement>(`[data-theme-id="${CSS.escape(savedId)}"]`);
    if (match) apply(match, false);
  }
}

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing or a full quota must not break theming. */
  }
}
