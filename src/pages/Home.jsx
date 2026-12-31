import { about } from "../data/content.js";
import AiWork from "../components/AiWork.jsx";
import Contact from "../components/Contact.jsx";
import Education from "../components/Education.jsx";
import Experience from "../components/Experience.jsx";
import Exploring from "../components/Exploring.jsx";
import Hero from "../components/Hero.jsx";
import MoreWork from "../components/MoreWork.jsx";
import Section from "../components/Section.jsx";
import Skills from "../components/Skills.jsx";
import Work from "../components/Work.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <AiWork />
      <Work />
      <MoreWork />
      <Section id="about" title="About">
        <div className="grid gap-x-12 gap-y-6 text-lg leading-relaxed text-muted lg:grid-cols-2 lg:[&>p:first-child]:col-span-2 lg:[&>p:first-child]:text-2xl lg:[&>p:first-child]:leading-relaxed lg:[&>p:first-child]:text-ink">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>
      <Skills />
      <Experience />
      <Exploring />
      <Education />
      <Contact />
    </>
  );
}
