import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro, ClosingCTA } from "@/components/ui";
import {
  CompassToolIcon,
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
    <>
      <PageIntro
        eyebrow="ABOUT PRIME AXIS"
        title={
          <>
            Practical insight.
            <br />
            <span className="gold-text">A broader perspective.</span>
          </>
        }
      >
        We bring structure to ambition, helping business owners connect the
        decisions of today with the enterprise they want to build.
      </PageIntro>
      <section className="container about-story">
        <div className="about-image">
          <Image
            src="/images/consulting.webp"
            alt="Illustrative business planning portfolio and strategy documents"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            priority
          />
          <span className="image-caption">
            Empowering Efficiency, Driving Innovation.
          </span>
        </div>
        <div>
          <h2>
            Closing the gap
            <br />
            between vision and execution.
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
            <div
              className="founder-monogram"
              aria-label="Founder portrait pending"
            >
              EG<span>PORTRAIT PENDING</span>
            </div>
            <h2>Eldhose George</h2>
            <p>Founder & Principal Consultant</p>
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
        <h2>Our principles, in practice.</h2>
        <div className="values-grid">
          {[
            [
              HandshakeIcon,
              "Integrity in every number",
              "Realistic projections. Transparent advice. A clear understanding of the decisions ahead.",
            ],
            [
              CompassToolIcon,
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
                <ValueIcon size={32} weight="light" />
                <h3>{title as string}</h3>
                <p>{text as string}</p>
              </article>
            );
          })}
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
