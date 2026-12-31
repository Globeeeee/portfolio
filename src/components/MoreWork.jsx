import { moreWork } from "../data/content.js";
import ExternalLink from "./ExternalLink.jsx";
import { Ride } from "./Illustrations.jsx";
import Phone from "./Phone.jsx";
import Section from "./Section.jsx";

function Visual({ item, delay }) {
  if (item.banners) {
    return item.banners.map((b) => (
      <img key={b.src} src={`/screens/${b.src}.webp`} alt={b.alt} width={1200} height={1067} loading="lazy" decoding="async" className="banner" />
    ));
  }
  if (!item.screens) return <Ride />;
  // The second phone starts one screen ahead, so the two never match.
  const shifted = [...item.screens.slice(1), item.screens[0]];
  return (
    <>
      <Phone screens={item.screens} alt={item.alt} delay={delay} />
      <div aria-hidden="true" className="mt-14 hidden w-64 shrink-0 sm:block">
        <Phone screens={shifted} alt="" delay={delay + 900} />
      </div>
    </>
  );
}

export default function MoreWork() {
  return (
    <Section id="more-work" title="More apps" intro="Two client apps on Google Play, and one earlier project." wide>
      <ul className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
        {moreWork.map((item, i) => (
          <li key={item.name} className="lg:last:odd:col-span-2 lg:last:odd:grid lg:last:odd:grid-cols-2 lg:last:odd:items-center lg:last:odd:gap-x-8">
            <div className={`plate stage stage-${item.id}`}>
              <Visual item={item} delay={i * 500} />
            </div>
            <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-[1fr_auto]">
              <div>
                <h3 className="display text-2xl">{item.name}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">{item.description}</p>
                <p className="mt-2 text-muted">{item.tech}</p>
                {item.note && <p className="mt-2 font-semibold">{item.note}</p>}
              </div>
              {item.links.length > 0 && (
                <div className="flex flex-wrap gap-x-6 sm:flex-col">
                  {item.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href} label={item.name}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
