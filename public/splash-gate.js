// Runs before the first paint (so not part of the bundle): the opening animation plays once per launch of the app,
// not again when the app reloads itself onto a new version.
try {
  if (sessionStorage.getItem('festival-log:splash')) document.documentElement.classList.add('no-splash')
  else sessionStorage.setItem('festival-log:splash', '1')
} catch {
  document.documentElement.classList.add('no-splash')
}
