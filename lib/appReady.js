// Tiny "the intro is over" signal shared by the preloader and page animations.
let ready = false;
const listeners = new Set();

export const isAppReady = () => ready;

export function markAppReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}

// Calls `cb` once the preloader has finished (immediately if it already has).
export function onAppReady(cb) {
  if (ready) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}
