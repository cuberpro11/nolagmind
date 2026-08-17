/** Nav behaviour: condense on scroll and the mobile sheet. */
export function initNav(): void {
  initScrollState();
  initMobileSheet();
}

function initScrollState(): void {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const update = () => {
    nav.toggleAttribute('data-scrolled', window.scrollY > 12);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initMobileSheet(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const sheet = document.querySelector<HTMLElement>('[data-nav-sheet]');
  if (!toggle || !sheet) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    sheet.toggleAttribute('data-open', open);
    // Prevent the page scrolling behind the sheet.
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  sheet.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // A resize into desktop layout must not leave the body scroll-locked.
  window.matchMedia('(min-width: 880px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}
