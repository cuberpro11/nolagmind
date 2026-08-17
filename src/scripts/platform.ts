/**
 * Progressive enhancement for the Mac-only download.
 *
 * The static markup already contains a working download link. This only *adds*
 * a copy-link path for visitors who are not on a Mac and therefore cannot use
 * the DMG on the device they are holding.
 */

const DOWNLOAD_URL = 'https://nolagmind.com/downloads/Nolagmind_macOS.dmg';

let initialised = false;

export function initPlatform(): void {
  // The button appears several times per page; only wire the page once.
  if (initialised) return;
  initialised = true;

  if (isMac()) return;

  document.querySelectorAll<HTMLElement>('[data-copy-link]').forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener('click', () => void copyLink(btn));
  });

  document.querySelectorAll<HTMLElement>('[data-platform-notice]').forEach((el) => {
    el.hidden = false;
  });
}

function isMac(): boolean {
  const uaData = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  if (uaData?.platform) return uaData.platform === 'macOS';

  // iPadOS reports as MacIntel but cannot run the app, so exclude touch Macs.
  const isMacUA = /Mac/i.test(navigator.platform || navigator.userAgent);
  const isTouch = navigator.maxTouchPoints > 1;
  return isMacUA && !isTouch;
}

async function copyLink(btn: HTMLElement): Promise<void> {
  const label = btn.querySelector<HTMLElement>('[data-copy-label]');
  const original = label?.textContent ?? '';

  try {
    await navigator.clipboard.writeText(DOWNLOAD_URL);
    if (label) label.textContent = 'Copied — open it on your Mac';
  } catch {
    // Clipboard can be blocked by permissions or an insecure context.
    if (label) label.textContent = DOWNLOAD_URL;
    selectText(label);
  }

  window.setTimeout(() => {
    if (label) label.textContent = original;
  }, 2600);
}

function selectText(el: HTMLElement | null): void {
  if (!el) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}
