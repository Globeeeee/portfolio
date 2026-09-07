import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("[data-footer]");
    let footerInView = false;

    const update = () => {
      setVisible(window.scrollY > 420 && !footerInView);
    };

    const onScroll = () => update();

    let observer;
    if (footer && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          footerInView = entry.isIntersecting;
          update();
        },
        { root: null, threshold: 0, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(footer);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <a
      href="#top"
      className={`back-to-top ${visible ? "is-visible" : ""}`}
      aria-label="Back to top"
      title="Back to top"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </a>
  );
}
