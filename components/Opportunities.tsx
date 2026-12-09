"use client";

import Image from "next/image";
import { useState } from "react";

const opportunities = [
  {
    label: "Local businesses",
    place: "The neighborhood shop",
    friction: "The same questions about stock and opening hours interrupt the workday.",
    idea: "An agent can answer routine questions and prepare an order for the owner to confirm.",
    human: "The shopkeeper stays in control of every promise and final decision.",
    image: "/about/about_opportunity_business_1796745749036.jpg",
    alt: "Editorial illustration of an Indian local shopkeeper and merchant reviewing voice-assisted store summaries on a tablet.",
  },
  {
    label: "Education",
    place: "The after-class question",
    friction: "A learner gets stuck when a teacher or mentor is not immediately available.",
    idea: "An agent can explain a concept in smaller steps and point to relevant learning material.",
    human: "Teachers guide the learning; the tool gives students another way to explore.",
    image: "/about/about_opportunity_education_1796745748824.jpg",
    alt: "Editorial illustration of two young Indian students collaborating on interactive study diagrams in a sunlit library.",
  },
  {
    label: "Agriculture",
    place: "A field, one decision at a time",
    friction: "Useful guidance can be hard to find when a farmer needs a quick, local answer.",
    idea: "An agent can organize trusted information and make the next practical step easier to find.",
    human: "Local knowledge leads. The agent helps make information easier to reach.",
    image: "/about/about_opportunity_agriculture_1796745750940.jpg",
    alt: "Editorial illustration of an Indian farmer and young innovator reviewing field guidance on a tablet.",
  },
  {
    label: "Everyday services",
    place: "Getting through the everyday",
    friction: "People spend time figuring out where to go, what to bring, and what happens next.",
    idea: "An agent can make service information clearer and guide people through a simple process.",
    human: "People remain at the center, with clear choices and a human handoff when needed.",
    image: "/about/about_opportunity_services_1796745751920.jpg",
    alt: "Editorial illustration of a neighborhood clinic coordinator and citizen scheduling an appointment with voice assistance.",
  },
] as const;

export default function Opportunities() {
  const [selected, setSelected] = useState(0);
  const opportunity = opportunities[selected];

  return (
    <div className="opportunity-explorer">
      <div className="opportunity-intro">
        <p>Pick an area to see what you could build.</p>
        <div className="opportunity-choices" role="group" aria-label="Choose an area of opportunity">
          {opportunities.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span>0{index + 1}</span>{item.label}<b aria-hidden="true">↗</b>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{opportunity.label}: {opportunity.place} selected.</p>
      </div>
      <article className="opportunity-story">
        <div className="opportunity-art">
          <Image src={opportunity.image} alt={opportunity.alt} width={1200} height={896} sizes="(max-width: 900px) 100vw, 55vw" />
          <svg aria-hidden="true" className="opportunity-sparkle opportunity-sparkle-one" viewBox="0 0 24 24" fill="none"><path d="M12 2 14 10l8 2-8 2-2 8-2-8-8-2 8-2 2-8Z" /></svg>
          <svg aria-hidden="true" className="opportunity-sparkle opportunity-sparkle-two" viewBox="0 0 24 24" fill="none"><path d="M12 3v18M3 12h18" /></svg>
          <span className="opportunity-place">{opportunity.place}</span>
        </div>
        <div className="opportunity-notes">
          <div><span>THE FRICTION</span><p>{opportunity.friction}</p></div>
          <div><span>A BUILDING OPPORTUNITY</span><p>{opportunity.idea}</p></div>
          <div><span>PEOPLE STAY IN CONTROL</span><p>{opportunity.human}</p></div>
        </div>
      </article>
    </div>
  );
}
