// Runs a spinner while it's on screen, and lets it rest when it isn't. On a slow phone it draws a little coarser.
export const drive = (cv, S) => {
  let on = false, seen = true, last = 0, slow = 0; const tick = t => { if (!on) return; const gap = t - last, dt = Math.min(.05, Math.max(.001, gap / 1000)); last = t; if (gap > 34) slow++; else slow = Math.max(0, slow - 1); if (slow > 14) { S.less(); slow = 0; } for (let n = 0; n < 3; n++) S.step(dt / 3); S.draw(); if (seen && !document.hidden && !S.still) requestAnimationFrame(tick); else on = false; };
  const wake = () => { if (on || !seen || document.hidden) return; on = true; last = performance.now(); slow = 0; requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) S.still ? S.draw() : wake(); }).observe(cv); document.addEventListener('visibilitychange', wake); new ResizeObserver(() => S.draw()).observe(cv); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); on = false; document.documentElement.classList.add('flat'); }); S.draw(); return {wake};
};
