import type { Metadata } from "next";
import { PageIntro, ClosingCTA } from "@/components/ui";
import { BrandMark } from "@/components/brand-logo";
import {
  CompassIcon,
  ChartLineUpIcon,
  HandshakeIcon,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Prime Axis Solutions, a business management consultancy and entrepreneurship academy led by Eldhose George in Edappally, Kochi.",
};

export default function About() {
  return (
    <div className="interior-page about-page">
      <PageIntro
        eyebrow="ABOUT PRIME AXIS"
        title={
          <>
            Practical insight.
            <br />
            <span className="accent-text">A broader perspective.</span>
          </>
        }
      >
        A business consultancy and entrepreneurship academy in Kochi, built
        around one purpose: bringing clarity and direction to your next move.
      </PageIntro>
      <section className="container about-story">
        <div className="about-brand-panel">
          <div className="about-brand-ring" aria-hidden="true" />
          <BrandMark className="about-compass" />
          <p>
            A sense of direction.
            <br />
            <strong>A commitment to progress.</strong>
          </p>
          <span>EDAPPALLY · KOCHI · KERALA</span>
        </div>
        <div>
          <p className="small-label">THE THINKING BEHIND PRIME AXIS</p>
          <h2>
            From an ambitious idea
            <br />
            to an organised enterprise.
          </h2>
          <p>
            Promising businesses need more than a good idea. They need
            structured capital access, reliable market intelligence and systems
            that work day after day.
          </p>
          <p>
            Headquartered in Edappally, Kochi, Prime Axis Solutions works at the
            intersection of corporate financial advisory and executive
            entrepreneurship education.
          </p>
          <p>
            We help established businesses plan their next move and equip
            emerging founders with a practical foundation for theirs.
          </p>
        </div>
      </section>
      <section className="section container mission-grid">
        <div>
          <p className="small-label">OUR VISION</p>
          <h2>
            A trusted partner
            <br />
            for structured growth.
          </h2>
          <p>
            To be the strategic partner MSMEs, industrialists and emerging
            entrepreneurs turn to for sustainable, disciplined scale.
          </p>
        </div>
        <div>
          <p className="small-label">OUR MISSION</p>
          <h2>
            Clear advice.
            <br />
            Practical progress.
          </h2>
          <p>
            To empower efficiency and drive innovation through financial
            advisory, end-to-end setup execution and real-world entrepreneurship
            training.
          </p>
        </div>
      </section>
      <section className="founder-section">
        <div className="container founder-grid">
          <div className="founder-identity">
            <p className="small-label">FOUNDER & PRINCIPAL CONSULTANT</p>
            <div className="founder-monogram" aria-hidden="true">
              EG<span>PRIME AXIS SOLUTIONS</span>
            </div>
            <h2>Eldhose George</h2>
            <p>Entrepreneur. Strategist. Advisor.</p>
            <div className="founder-profile-note">
              A perspective shaped by hands-on business ownership.
            </div>
          </div>
          <div>
            <p className="eyebrow">LEADERSHIP WITH OPERATING EXPERIENCE</p>
            <h2>
              A view from the boardroom.
              <br />
              An understanding of the ground.
            </h2>
            <p>
              Eldhose George is a multi-venture entrepreneur and business
              strategist whose advisory work draws on hands-on industry
              ownership.
            </p>
            <p>
              Alongside Prime Axis Solutions, he owns and operates OleoMec
              Engineering and Molel Food Products. That experience connects
              financial planning with the realities of setup, compliance,
              staffing and distribution.
            </p>
            <p>
              Through the consultancy and Business Academy, he brings those
              lessons to founders building their own enterprises.
            </p>
            <div className="founder-domains">
              <span>Business advisory</span>
              <span>Industrial engineering</span>
              <span>Entrepreneurship education</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section container values-section">
        <div className="values-intro">
          <p className="small-label">WHAT GUIDES US</p>
          <h2>
            Our principles,
            <br />
            in practice.
          </h2>
        </div>
        <div className="values-grid">
          {[
            [
              HandshakeIcon,
              "Integrity in every number",
              "Realistic projections. Transparent advice. A clear understanding of the decisions ahead.",
            ],
            [
              CompassIcon,
              "Execution over theory",
              "Practical roadmaps shaped by real market conditions and operating experience.",
            ],
            [
              ChartLineUpIcon,
              "Structured growth",
              "Build a business that is organised, bankable and ready for its next chapter.",
            ],
          ].map(([Icon, title, text]) => {
            const ValueIcon = Icon as typeof HandshakeIcon;
            return (
              <article key={title as string}>
                <ValueIcon size={28} weight="light" />
                <div>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ClosingCTA />
    </div>
  );
}
