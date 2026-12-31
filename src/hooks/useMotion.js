import { useSyncExternalStore } from "react";

// Shared play/pause state for every animation. The device's reduced-motion setting always wins.
const listeners = new Set();
let paused = false;

const reducedQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(listener) {
  const query = reducedQuery();
  listeners.add(listener);
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

export function useMotion() {
  // The server renders the still version, so the first paint never depends on this.
  return useSyncExternalStore(subscribe, () => !paused && !reducedQuery().matches, () => false);
}

export function toggleMotion() {
  paused = !paused;
  document.documentElement.classList.toggle("still", paused);
  listeners.forEach((listener) => listener());
}
