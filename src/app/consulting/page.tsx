import type { Metadata } from "next";
import Link from "next/link";
import { Accordion, ButtonLink, ClosingCTA, PageIntro } from "@/components/ui";
import { BrandMark } from "@/components/brand-logo";
import { services } from "@/lib/content";
import {
  CheckIcon,
  CompassIcon,
  FileTextIcon,
  ChartLineUpIcon,
  BuildingsIcon,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business & MSME Consulting",
  description:
    "Explore project finance, DPRs, government subsidy assistance, business setup, distribution and accounting advisory.",
};

export default function Consulting() {
  return (
    <div className="interior-page consulting-page">
      <PageIntro
        eyebrow="CORPORATE & MSME ADVISORY"
        title={
          <>
            A clearer strategy.
            <br />
            <span className="accent-text">A stronger business.</span>
          </>
        }
      >
        Make your next move with the right research, financial structure and
        practical support. From the first project report to the next phase of
        growth.
      </PageIntro>
      <section
        className="container advisory-orientation"
        aria-label="Our advisory approach"
      >
        <div className="orientation-copy">
          <span className="small-label">A PARTNER THROUGH THE PROCESS</span>
          <h2>
            Know where you stand.
            <br />
            See the way forward.
          </h2>
          <p>
            Capital, markets, operations and compliance are connected. We help
            you put the whole picture into perspective.
          </p>
          <ButtonLink href="/contact?type=consulting">
            Book a Consultation
          </ButtonLink>
        </div>
        <div className="orientation-diagram" aria-hidden="true">
          <div className="orientation-rings">
            <BrandMark className="orientation-compass" />
          </div>
          <span className="orientation-point point-capital">Capital</span>
          <span className="orientation-point point-strategy">Strategy</span>
          <span className="orientation-point point-execution">Execution</span>
          <span className="orientation-centre">A clear direction.</span>
        </div>
      </section>
      <div
        className="container advisory-shortcuts"
        aria-label="Popular advisory areas"
      >
        <Link href="#loans">
          <ChartLineUpIcon size={24} weight="light" />
          <span>
            MSME & agri finance<strong>₹2 Crore+ project focus</strong>
          </span>
        </Link>
        <Link href="#dpr">
          <FileTextIcon size={24} weight="light" />
          <span>
            Research & planning<strong>Bank-ready project reports</strong>
          </span>
        </Link>
        <Link href="#setup">
          <BuildingsIcon size={24} weight="light" />
          <span>
            Setup & operations<strong>From plan to practice</strong>
          </span>
        </Link>
      </div>
      <section className="section container services-layout">
        <aside>
          <p className="eyebrow">OUR ADVISORY SERVICES</p>
          <h2>
            Support for the
            <br />
            decisions ahead.
          </h2>
          <p>
            Select a service to explore how we can help your business move
            forward.
          </p>
          <div className="advisory-focus">
            <CompassIcon size={25} weight="light" />
            <span>
              Research-led thinking.
              <br />
              Practical execution.
            </span>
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
          <div className="process-heading">
            <p className="small-label">THE PRIME AXIS APPROACH</p>
            <h2>
              A considered process.
              <br />A practical outcome.
            </h2>
          </div>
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
    </div>
  );
}
