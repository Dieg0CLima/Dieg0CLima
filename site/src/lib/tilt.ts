// 3D tilt with a light under the pointer, after "Tilt Card" (https://21st.dev/@tom_ui/components/tilt-card).
// It only writes --rx/--ry (-1..1 from the centre) and --mx/--my (light position); global.css does the rest.
// Only for a real mouse with motion allowed, and it follows the setting if it changes while the page is open.
const allowed = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');

document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  };
  el.addEventListener('pointermove', (e) => {
    if (!allowed.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const [x, y] = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      el.style.setProperty('--rx', (x * 2 - 1).toFixed(3));
      el.style.setProperty('--ry', (y * 2 - 1).toFixed(3));
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
  });
  el.addEventListener('pointerleave', reset);
  allowed.addEventListener('change', reset);
});
