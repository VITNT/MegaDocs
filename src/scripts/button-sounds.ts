const preferenceKey = 'megadocs-button-sounds';
let enabled = true;
// Preload a tiny local sample; a small pool keeps repeated clicks responsive.
const clicks = Array.from({ length: 4 }, () => {
  const audio = new Audio('/sounds/button-click.mp3');
  audio.preload = 'auto';
  audio.volume = 0.4;
  return audio;
});
let nextClick = 0;
let lastPlayed = -Infinity;
// Resolves when the current click sound ends; undefined when nothing is playing.
let playing: Promise<unknown> | undefined;
// Longest a link may wait for its sound (the sample itself is about 75ms).
const maxWait = 160;

try {
  enabled = localStorage.getItem(preferenceKey) !== 'off';
} catch {}

function updateToggle(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(enabled));
    button.title = `Button sounds ${enabled ? 'on' : 'off'}`;
  });
}

function playTap(): void {
  if (!enabled || performance.now() - lastPlayed < 45) return;

  try {
    const audio = clicks[nextClick];
    nextClick = (nextClick + 1) % clicks.length;
    audio.currentTime = 0;
    // Playback stays inside the activation gesture, including keyboard clicks.
    const current: Promise<unknown> = audio.play()
      .then(() => new Promise((resolve) => audio.addEventListener('ended', resolve, { once: true })))
      .catch(() => {})
      .finally(() => { if (playing === current) playing = undefined; });
    playing = current;
    lastPlayed = performance.now();
  } catch {
    // Audio is optional; unavailable audio must never interrupt a button action.
  }
}

updateToggle();

// Capture before an action hides its button (for example, closing the search dialog).
// Native click events cover mouse, touch, Enter, and Space without double playback.
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  // Every link and control sounds the same on every page. Opt out with data-button-sound="off".
  const control = event.target.closest<HTMLElement>(
    'a[href], button, summary, select, input[type="radio"], input[type="checkbox"], [data-button-sound]',
  );
  if (!control || control.matches(':disabled') || control.closest('[inert], [aria-disabled="true"], [data-button-sound="off"]')) return;

  if (control.hasAttribute('data-sound-toggle')) {
    enabled = !enabled;
    try { localStorage.setItem(preferenceKey, enabled ? 'on' : 'off'); } catch {}
    updateToggle();
  }

  playTap();
}, { capture: true });

// Leaving the page cuts its audio off, so a link that opens in this tab waits
// for the click sound first. This runs after the page's own click handlers.
document.addEventListener('click', (event) => {
  if (!playing || event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
  if (!/^https?:$/.test(link.protocol)) return;
  // Jumps within the page don't unload it.
  if (link.hash && link.origin === location.origin && link.pathname === location.pathname && link.search === location.search) return;

  event.preventDefault();
  const { href } = link;
  void Promise.race([playing, new Promise((resolve) => setTimeout(resolve, maxWait))])
    .then(() => location.assign(href));
});
