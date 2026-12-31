import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/content.js";
import { story } from "../data/story.js";
import { toggleMotion, useMotion } from "../hooks/useMotion.js";
import { useToggleTheme } from "../hooks/useTheme.js";
import { Close, Menu, Moon, Pause, Play, Sun } from "./icons.jsx";

const iconButton = "grid size-11 place-items-center rounded-lg text-muted transition-colors hover:text-ink";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const moving = useMotion();
  const toggleTheme = useToggleTheme();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-canvas">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="/" className="inline-flex min-h-11 items-center font-semibold sm:text-lg tracking-tight">
          {profile.name}
          <span lang="ur" dir="rtl" className="urdu ml-3 hidden text-sm text-warm sm:inline">
            {story.nameUrdu}
          </span>
        </a>

        <div className="flex items-center sm:gap-1">
          <nav aria-label="Main" className="mr-3 hidden md:block">
            <ul className="flex gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-11 items-center px-3 text-muted transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggleMotion}
            aria-label={moving ? "Pause animations" : "Play animations"}
            className={`${iconButton} motion-reduce:hidden`}
          >
            {moving ? <Pause /> : <Play />}
          </button>

          <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme" className={iconButton}>
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </button>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`${iconButton} -mr-2.5 md:hidden`}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-canvas md:hidden">
        <ul className="wrap py-2">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line last:border-0">
              <a href={link.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center text-xl font-semibold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
