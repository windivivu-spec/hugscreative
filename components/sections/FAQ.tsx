import { site } from "@/data/site";
import Link from "next/link";
import { agencyPath } from "@/data/search-content";
import SectionLabel from "@/components/ui/SectionLabel";
const items = [
  [
    "What do you need to get started?",
    "Share your goals, the services you need, your target deadline, and any existing assets or references. We’ll clarify the scope with you.",
  ],
  [
    "Can you work with our existing footage and brand guidelines?",
    "Yes. Share your footage, images, and brand guidelines so we can assess what is usable and identify any gaps.",
  ],
  [
    "How do pricing and revisions work?",
    "We quote based on the project scope. Deliverables, revision rounds, and any additional costs are agreed before work begins.",
  ],
  [
    "Do you support both brands and agencies?",
    "Yes. We work directly with brands on individual projects or ongoing content, and support agencies with specialist creative production. Your dedicated project lead coordinates the scope, team, and feedback.",
  ],
  [
    "How do you coordinate with U.S. clients?",
    "Projects are coordinated remotely through a dedicated contact. We agree on communication channels, meeting times, and feedback milestones at the start.",
  ],
  ["Where is event photography available?", site.photographyCoverage],
];
export default function FAQ({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      className={`faq-section ${standalone ? "faq-standalone" : "home-faq"}`}
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div>
        {!standalone && (
          <SectionLabel index="05">
            A LITTLE CLARITY BEFORE WE START
          </SectionLabel>
        )}
        <Heading id="faq-heading">
          <em>Good</em> <br /> questions.
        </Heading>
      </div>
      <div className="faq-list">
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span aria-hidden="true" className="faq-toggle" />
            </summary>
            <p>{a}</p>
              {q === "How do you coordinate with U.S. clients?" && (
                <p><Link className="text-link" href={agencyPath}>Creative production for U.S. agencies</Link></p>
              )}
          </details>
        ))}
      </div>
    </section>
  );
}
