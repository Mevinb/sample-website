import type { Metadata } from "next";
import Image from "next/image";
import { Accordion, ButtonLink, ClosingCTA, PageIntro } from "@/components/ui";
import { services } from "@/lib/content";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business & MSME Consulting",
  description:
    "Explore project finance, DPRs, government subsidy assistance, business setup, distribution and accounting advisory.",
};

export default function Consulting() {
  return (
    <>
      <PageIntro
        eyebrow="CORPORATE & MSME ADVISORY"
        title={
          <>
            A clearer strategy.
            <br />
            <span className="gold-text">A stronger business.</span>
          </>
        }
      >
        From your first project report to your next phase of growth, we connect
        financial clarity with practical execution.
      </PageIntro>
      <section className="container consulting-overview">
        <div className="consulting-image">
          <Image
            src="/images/consulting.webp"
            alt="Illustrative planning documents and a business portfolio"
            fill
            sizes="(max-width: 767px) 100vw, 60vw"
            priority
          />
        </div>
        <div className="consulting-note">
          <span className="small-label">OUR APPROACH</span>
          <h2>
            One partner.
            <br />A wider perspective.
          </h2>
          <p>
            Capital, markets, operations and compliance are connected. Your
            advisory should be too.
          </p>
          <ButtonLink href="/contact?type=consulting">
            Book a Consultation
          </ButtonLink>
        </div>
      </section>
      <section className="section container services-layout">
        <aside>
          <p className="eyebrow">HOW WE CAN HELP</p>
          <h2>
            Expertise that meets
            <br />
            you where you are.
          </h2>
          <p>Explore the support your next business decision needs.</p>
          <div className="advisory-focus">
            <strong>₹2 Crore+</strong>
            <span>MSME & agricultural loan focus</span>
          </div>
        </aside>
        <div className="service-accordions">
          {services.map((service, index) => (
            <Accordion
              key={service.id}
              id={service.id}
              title={service.name}
              number={String(index + 1).padStart(2, "0")}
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
          <h2>
            From the first conversation
            <br />
            to a practical way forward.
          </h2>
          <div className="process-grid">
            {[
              [
                "Discover",
                "Understand your business, capital needs and market opportunity.",
              ],
              [
                "Structure",
                "Build the project report, financial model and execution roadmap.",
              ],
              [
                "Coordinate",
                "Align financing, documentation and operational setup.",
              ],
              [
                "Strengthen",
                "Put the systems in place for disciplined, sustainable growth.",
              ],
            ].map(([title, text], i) => (
              <div key={title}>
                <span className="process-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
