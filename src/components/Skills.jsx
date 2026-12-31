import { skills } from "../data/content.js";
import Section from "./Section.jsx";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Everything here comes from work on real products." wide>
      <dl>
        {skills.map((group) => (
          <div key={group.name} className="grid gap-x-10 gap-y-3 border-t border-line py-9 last:pb-0 lg:grid-cols-12">
            <dt className="lg:col-span-4">
              <span className="text-xl font-semibold">{group.name}</span>
              <span className="mt-1 block text-lg text-muted">{group.summary}</span>
            </dt>
            <dd className="lg:col-span-8">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-lg leading-snug sm:gap-x-10 sm:text-xl">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
