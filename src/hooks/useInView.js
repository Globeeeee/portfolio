import { useEffect, useRef, useState } from "react";

export function useInView(options = {}) {
  const {
    threshold = 0.01,
    // Start reveal before the element is fully on screen
    rootMargin = "0px 0px 18% 0px",
    once = true,
  } = options;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    // Already in view on mount (above-the-fold / fast scroll)
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 0;
    if (rect.top < vh * 1.05 && rect.bottom > 0) {
      setVisible(true);
      if (once) return undefined;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, visible];
}
