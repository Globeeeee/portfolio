import { profile, site } from "./data/content.js";
import { caseStudies } from "./data/caseStudies.js";

export const studies = caseStudies.filter((c) => c.overview);

export const caseStudyHref = (slug) => `/work/${slug}/`;

export function matchCaseStudy(path) {
  const slug = path.match(/^\/work\/([^/]+)\/?$/)?.[1];
  return studies.find((c) => c.slug === slug);
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  url: `${site.url}/`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["AI application development", "LLM integration", "Flutter", "React Native", "Software engineering"],
};

/** Every page the build writes to disk, with its metadata. */
export const pages = [
  { path: "/", title: site.title, description: site.description, jsonLd: person },
  ...studies.map((c) => ({
    path: caseStudyHref(c.slug),
    title: `${c.name} case study | ${profile.name}`,
    description: c.summary,
  })),
];

export const notFoundPage = {
  path: "/404",
  title: `Page not found | ${profile.name}`,
  description: site.description,
  noindex: true,
};
