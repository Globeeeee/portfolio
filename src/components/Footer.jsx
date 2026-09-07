import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text-faint)] sm:text-[13px]">
          Contact
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-[clamp(1.75rem,6vw,3.4rem)] font-bold leading-[1.05] tracking-tight">
          Got a product that needs to ship?
        </h2>
        <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-[var(--text-dim)] sm:text-[1.05rem]">
          I&apos;m open to senior mobile roles and focused freelance builds. Recruiters welcome —
          send context, not a cold blast.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex max-w-full min-h-11 items-center justify-center break-all rounded-md bg-[var(--accent)] px-4 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] transition hover:opacity-90 sm:px-5 sm:text-[15px]"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium transition hover:border-[var(--accent)] sm:px-5 sm:text-[15px]"
          >
            LinkedIn
          </a>
          <a
            href={`tel:${profile.phoneHref}`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-[14px] font-medium transition hover:border-[var(--accent)] sm:px-5 sm:text-[15px]"
          >
            {profile.phone}
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-[13px] text-[var(--text-faint)] sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-8">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            {profile.location} · {profile.timezone}
          </span>
        </div>
      </div>
    </footer>
  );
}
