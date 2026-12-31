import { Fragment } from "react";
import { profile } from "../data/content.js";
import ExternalLink from "./ExternalLink.jsx";
import Story from "./Story.jsx";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip">
      <Story>
        <h1 id="hero-title" className="display text-[clamp(2.75rem,5.6vw,5.25rem)] leading-none">
          {profile.headline.split(" ").map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="whitespace-nowrap">{word}</span>
            </Fragment>
          ))}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{profile.intro}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="button button-primary">
            Let's talk
          </a>
          <a href="#work" className="button">
            View projects
          </a>
          {profile.cv && (
            <a href={profile.cv} download className="button">
              Download CV
            </a>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6">
          <p className="text-muted">
            {profile.location}. {profile.availability}.
          </p>
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        </div>
      </Story>
    </section>
  );
}
