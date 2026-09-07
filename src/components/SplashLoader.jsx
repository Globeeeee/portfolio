import { useEffect } from "react";

const MIN_MS = 1600;

/** Drives the single HTML #boot-splash — no second overlay. */
export default function SplashLoader() {
  useEffect(() => {
    const boot = document.getElementById("boot-splash");
    const bar = document.getElementById("boot-bar");
    const pct = document.getElementById("boot-pct");
    if (!boot) {
      document.documentElement.classList.add("splash-done");
      return undefined;
    }

    const started = performance.now();
    let cancelled = false;
    let leaveTimer;
    let removeTimer;
    let raf;

    const setProgress = (value) => {
      const n = Math.max(0, Math.min(100, Math.round(value)));
      if (bar) bar.style.width = `${n}%`;
      if (pct) pct.textContent = String(n);
    };

    const tick = (now) => {
      if (cancelled) return;
      const t = Math.min(1, (now - started) / MIN_MS);
      const eased = 1 - (1 - t) ** 3;
      setProgress(8 + eased * 92);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      if (cancelled) return;
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      leaveTimer = window.setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        document.documentElement.classList.add("splash-done");
        removeTimer = window.setTimeout(() => {
          boot.remove();
        }, 600);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return null;
}
