/** Takes the opening animation (index.html, styles/splash.css) away once it has faded out, or at a tap. */
export function clearSplash(splash: HTMLElement | null): void {
  if (!splash) return
  splash.addEventListener('pointerdown', () => splash.remove(), { once: true })
  // The letters' and the band's animations bubble up here too: only the splash's own fade ends it.
  splash.addEventListener('animationend', (event) => {
    if (event.target === splash) splash.remove()
  })
  // Hidden, faded out before the app's code arrived, or reduced motion: there is nothing to wait for.
  if (splash.getAnimations().every((animation) => animation.playState === 'finished')) splash.remove()
}
