import { useEffect, useRef, useState } from "react";
import { slides } from "../data/story.js";
import { useMotion } from "../hooks/useMotion.js";
import Drawing from "./Drawings.jsx";
import { ArrowLeft, ArrowRight } from "./icons.jsx";

const SLIDE_MS = 18000; // Time to read about 50 words. Also the length of the progress line, through --slide-ms.
const SWIPE_PX = 45;

function Page({ slide, state, drawn }) {
  return (
    <div className="chapter" data-state={state} data-draw={drawn ? "play" : undefined}>
      <p className="text-sm text-muted">
        {slide.kind}, {slide.when}
      </p>
      <p className="mt-1 text-3xl leading-tight font-semibold">{slide.title}</p>
      <Drawing id={slide.id} label={slide.drawing} />
      <p className="written">{slide.text}</p>
      <p className="ending">{slide.ending}</p>
    </div>
  );
}

export default function Story({ children }) {
  const moving = useMotion();
  const [{ page, from, back }, setPage] = useState({ page: 0, from: null, back: false });
  const [held, setHeld] = useState(false);
  const touch = useRef(0);
  const running = moving && !held;

  const open = (next, back = false) => setPage((now) => (next === now.page ? now : { page: next, from: now.page, back }));
  const forward = () => open((page + 1) % slides.length);
  const backward = () => open((page - 1 + slides.length) % slides.length, true);

  useEffect(() => {
    if (!running) return;
    const turn = setTimeout(() => setPage({ page: (page + 1) % slides.length, from: page, back: false }), SLIDE_MS);
    return () => clearTimeout(turn);
  }, [running, page]);

  function stateOf(i) {
    if (i === page) return moving && back ? "returning" : "current";
    if (moving && i === from) return back ? "under" : "leaving";
  }

  // The slider waits while someone is reading or using it.
  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: (e) => e.target.matches(":focus-visible") && setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <div className="story" style={{ "--slide-ms": `${SLIDE_MS}ms` }}>
      <div className="wrap grid gap-x-10 gap-y-14 pt-12 pb-12 sm:pt-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">{children}</div>
        <section
          aria-label="Selected products"
          aria-roledescription="carousel"
          className="lg:col-span-5"
          {...hold}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const moved = e.changedTouches[0].clientX - touch.current;
            if (moved < -SWIPE_PX) forward();
            if (moved > SWIPE_PX) backward();
          }}
        >
          <div className="book">
            <div className="page">
              {slides.map((slide, i) => (
                <Page key={slide.id} slide={slide} state={stateOf(i)} drawn={moving && i === page} />
              ))}
              <div className="page-foot">
                <span className="ml-auto flex items-center font-sans">
                  <button type="button" onClick={backward} aria-label="Previous product" className="arrow">
                    <ArrowLeft />
                  </button>
                  <span className="min-w-12 text-center text-sm text-muted">
                    {page + 1} / {slides.length}
                  </span>
                  <button type="button" onClick={forward} aria-label="Next product" className="arrow">
                    <ArrowRight />
                  </button>
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <nav aria-label="Products in the slider" className="wrap pb-2 sm:pb-4" {...hold}>
        <ol className="grid grid-cols-5 gap-x-3 sm:gap-x-6">
          {slides.map((slide, i) => (
            <li key={slide.id}>
              <button
                type="button"
                onClick={() => open(i, i < page)}
                aria-current={i === page ? "step" : undefined}
                data-running={(i === page && running) || undefined}
                className="step"
              >
                <span className="display text-xl leading-tight max-lg:sr-only">{slide.title}</span>
                <span className="mt-1 text-muted max-lg:sr-only">{slide.kind}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
