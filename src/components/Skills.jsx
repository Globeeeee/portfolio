import { skills } from "../data/content.js";
import Section from "./Section.jsx";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Everything here comes from work on a real product. What I am still learning has its own section below." wide>
      <dl>
        {skills.map((group) => (
          <div key={group.name} className="grid gap-x-10 gap-y-3 border-t border-line py-8 last:pb-0 lg:grid-cols-12">
            <dt className="lg:col-span-4">
              <span className="text-lg font-semibold">{group.name}</span>
              <span className="mt-1 block text-muted">{group.summary}</span>
            </dt>
            <dd className="display text-2xl leading-snug lg:col-span-8 lg:text-[1.75rem] lg:leading-snug">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
