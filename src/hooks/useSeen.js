import { useEffect, useRef, useState } from "react";
import { useMotion } from "./useMotion.js";

/**
 * Plays an entrance once, when the element is first seen.
 * undefined = finished drawing (no JavaScript, or motion is off), "armed" = waiting, "play" = running.
 */
export function useSeen(threshold = 0.35) {
  const ref = useRef(null);
  const moving = useMotion();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, "data-draw": moving ? (seen ? "play" : "armed") : undefined };
}
