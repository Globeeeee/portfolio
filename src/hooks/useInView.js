import { useEffect, useRef, useState } from "react";

export function useInView(options = {}) {
  const {
    threshold = 0.08,
    rootMargin = "0px 0px -8% 0px",
    once = true,
  } = options;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    // Prefer earlier, smoother reveals on shorter viewports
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
