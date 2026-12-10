import type { Metadata } from "next";
import Link from "next/link";
import { Accordion, ButtonLink, ClosingCTA, PageIntro } from "@/components/ui";
import { services } from "@/lib/content";
import { CheckIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business & MSME Consulting",
  description:
    "Project finance, DPRs, government subsidy assistance, business setup, distribution and accounting advisory in Kochi.",
};

export default function Consulting() {
  return (
    <div className="interior-page consulting-page">
      <div className="consulting-opening container">
        <PageIntro
          eyebrow="Business & MSME consulting"
          title={
            <>
              A clearer strategy.
              <br />A stronger business.
            </>
          }
        >
          Research, funding preparation and operational support for the
          decisions that shape your business.
        </PageIntro>
        <aside className="project-focus">
          <span className="small-label">Project finance focus</span>
          <strong>₹2 Crore+</strong>
          <p>MSME and agricultural project loan facilitation.</p>
          <ButtonLink href="/contact?type=consulting&service=loans">
            Discuss Your Project
          </ButtonLink>
        </aside>
      </div>
      <nav
        className="container service-directory"
        aria-label="Explore consulting services"
      >
        {services.map((service, index) => (
          <Link href={`#${service.id}`} key={service.id}>
            <strong>{service.name}</strong>
            <ArrowUpRightIcon size={19} />
          </Link>
        ))}
      </nav>
      <section className="container services-layout">
        <aside className="service-guide">
          <p className="small-label">Advisory services</p>
          <h2>
            The work behind
            <br />
            your next move.
          </h2>
          <p>
            Select a service for the scope of work and practical deliverables.
          </p>
          <div className="service-guide-note">
            Have a project in mind?
            <br />
            <a href="/contact?type=consulting">Talk it through with us.</a>
          </div>
        </aside>
        <div className="service-accordions">
          {services.map((service, index) => (
            <Accordion
              key={service.id}
              id={service.id}
              title={service.name}
              open={index === 0}
            >
              <p className="service-lead">{service.short}</p>
              <p>{service.description}</p>
              <h4>What we deliver</h4>
              <ul className="deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <CheckIcon size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                secondary
                href={`/contact?type=consulting&service=${service.id}`}
              >
                Discuss this Service
              </ButtonLink>
            </Accordion>
          ))}
        </div>
      </section>
      <section className="process-section">
        <div className="container">
          <div className="process-heading">
            <span className="small-label">How a project moves forward</span>
            <h2>
              A practical process,
              <br />
              from the first conversation.
            </h2>
          </div>
          <div className="process-grid">
            {[
              [
                "Understand",
                "Assess your business model, capital needs and market opportunity.",
              ],
              [
                "Prepare",
                "Research the project, structure the numbers and document the plan.",
              ],
              [
                "Coordinate",
                "Support institutional coordination and operational setup.",
              ],
              [
                "Strengthen",
                "Establish financial controls and systems for the next stage.",
              ],
            ].map(([title, text], index) => (
              <article key={title}>
                <span className="process-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClosingCTA />
    </div>
  );
}
