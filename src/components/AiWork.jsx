import { aiExperience } from "../data/aiWork.js";
import AiFlow from "./AiFlow.jsx";
import { ArrowRight } from "./icons.jsx";
import Section from "./Section.jsx";

export default function AiWork() {
  return (
    <Section
      id="ai"
      title="My AI experience"
      intro="I build with hosted AI models and make them dependable enough for everyday use."
      wide
    >
      <AiFlow items={aiExperience} />
      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-line pt-6">
        <p className="max-w-2xl text-muted">
          My work is integrating models, not training them. I am studying machine learning now.
        </p>
        <a href="#work" className="link">
          See it in my projects <ArrowRight />
        </a>
      </div>
    </Section>
  );
}
