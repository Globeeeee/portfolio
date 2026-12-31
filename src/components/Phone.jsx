import { useEffect, useRef, useState } from "react";
import { useMotion } from "../hooks/useMotion.js";

/**
 * Frame that swipes through real app screens while it is on screen.
 * `screens` are base names in public/screens, or in the public folder named by `folder`.
 */
export default function Phone({ screens, alt, folder = "screens", delay = 0, eager = false, className = "" }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const moving = useMotion();
  const count = screens.length;

  useEffect(() => {
    if (count < 2) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [count]);

  useEffect(() => {
    if (!moving || !visible || count < 2) return;
    let interval;
    const next = () => setIndex((i) => (i + 1) % count);
    const start = setTimeout(() => {
      next();
      interval = setInterval(next, 3400);
    }, 2200 + delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [moving, visible, count, delay]);

  const previous = (index - 1 + count) % count;

  return (
    <div ref={ref} role="img" aria-label={alt} className={`phone ${className}`}>
      <div className="phone-screen">
        {screens.map((screen, i) => (
          <img
            key={screen}
            src={`/${folder}/${screen}.webp`}
            alt=""
            width={560}
            height={1213}
            loading={eager && i === 0 ? "eager" : "lazy"}
            fetchPriority={eager && i === 0 ? "high" : undefined}
            decoding="async"
            data-state={i === index ? "current" : i === previous ? "previous" : "next"}
          />
        ))}
      </div>
    </div>
  );
}
