/**
 * Default: polished, self-contained illustrated 2.5D renderer; no CDN required.
 * ?renderer=three keeps the original Three.js procedural version available for comparison.
 * Both renderers use the *same* gameplay, level definitions, education and save data.
 * Wrapped in an async IIFE (no top-level await) for older iPadOS / Android tablet browsers.
 */
(async function boot() {
  let Renderer;
  if (typeof location !== 'undefined' && typeof URLSearchParams !== 'undefined' && new URLSearchParams(location.search).get('renderer') === 'three') {
    const mod = await import('./scene3d.js');
    Renderer = mod.World3D;
  } else {
    const mod = await import('./premium.js');
    Renderer = mod.PainterWorld;
  }
  window.LeapScene3D = Renderer;
  await import('./adventure_feel.js');
  await import('./audio_aaa.js');
  await import('./game.js');
})();
