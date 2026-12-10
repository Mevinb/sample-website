import type { Metadata } from "next";
import { PageIntro, ClosingCTA } from "@/components/ui";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Prime Axis Solutions is a business consultancy and entrepreneurship academy led by Eldhose George in Edappally, Kochi.",
};

export default function About() {
  return (
    <div className="interior-page about-page">
      <div className="container about-opening">
        <PageIntro
          eyebrow="About Prime Axis Solutions"
          title={
            <>
              Business knowledge.
              <br />
              Put to work.
            </>
          }
        >
          We help founders connect an ambitious business idea with the research,
          capital planning and operational discipline needed to make it work.
        </PageIntro>
        <aside className="about-fact-sheet">
          <span className="small-label">Our base</span>
          <strong>
            Edappally,
            <br />
            Kochi.
          </strong>
          <p>
            Business advisory and entrepreneurship education for businesses in
            Kerala and beyond.
          </p>
        </aside>
      </div>
      <section className="container about-story">
        <div>
          <span className="small-label">Why we exist</span>
          <h2>
            Closing the gap
            <br />
            between a plan
            <br />
            and a working business.
          </h2>
        </div>
        <div>
          <p className="about-lead">
            Good ideas need sound decisions behind them.
          </p>
          <p>
            Promising businesses need structured capital access, reliable market
            intelligence and systems that work day after day. Prime Axis
            Solutions was established to help founders bring those pieces
            together.
          </p>
          <p>
            Our consultancy supports the practical work of project planning,
            institutional funding preparation, business setup and operational
            growth. Our Business Academy makes that knowledge accessible to
            entrepreneurs building their own ventures.
          </p>
        </div>
      </section>
      <section className="founder-section">
        <div className="container founder-grid">
          <div className="founder-identity">
            <span className="small-label">Founder & principal consultant</span>
            <h2>
              Eldhose
              <br />
              George.
            </h2>
            <p>Entrepreneur · Business strategist</p>
            <div className="founder-enterprises">
              <span>Prime Axis Solutions</span>
              <span>OleoMec Engineering</span>
              <span>Molel Food Products</span>
            </div>
          </div>
          <div className="founder-copy">
            <h2>
              Advice informed
              <br />
              by operating experience.
            </h2>
            <p>
              Eldhose George is a multi-venture entrepreneur whose advisory work
              draws on hands-on business ownership.
            </p>
            <p>
              Alongside leading Prime Axis Solutions, he owns and operates
              OleoMec Engineering and Molel Food Products. That experience
              connects financial planning with the realities of setup,
              compliance, staffing and distribution.
            </p>
            <p>
              Through the consultancy and Business Academy, he brings those
              practical lessons to founders building their own enterprises.
            </p>
            <div className="founder-note">
              An understanding of the numbers.
              <br />
              An understanding of the work behind them.
            </div>
          </div>
        </div>
      </section>
      <section className="container mission-grid">
        <article>
          <span className="small-label">Our vision</span>
          <h2>
            A trusted partner
            <br />
            for structured growth.
          </h2>
          <p>
            To be the strategic partner MSMEs, industrialists and emerging
            entrepreneurs turn to for sustainable, disciplined scale.
          </p>
        </article>
        <article>
          <span className="small-label">Our mission</span>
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
        </article>
      </section>
      <section className="container values-section">
        <div>
          <span className="small-label">How we work</span>
          <h2>
            Principles that
            <br />
            show up in the work.
          </h2>
        </div>
        <div className="values-grid">
          {[
            [
              "Integrity in every number",
              "Realistic projections, transparent advice and a clear understanding of the decisions ahead.",
            ],
            [
              "Execution over theory",
              "Practical roadmaps shaped by real market conditions and operating experience.",
            ],
            [
              "Structured growth",
              "Build a business that is organised, bankable and ready for its next chapter.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <CheckIcon size={21} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ClosingCTA />
    </div>
  );
}
