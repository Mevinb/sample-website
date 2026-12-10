import Image from "next/image";
import Link from "next/link";
import { EnterpriseStory } from "@/components/enterprise-story";
import { ButtonLink, ClosingCTA } from "@/components/ui";
import {
  ChartLineUpIcon,
  GraduationCapIcon,
  BuildingsIcon,
  PlantIcon,
  StorefrontIcon,
  LightbulbIcon,
  GlobeHemisphereWestIcon,
  FilesIcon,
  CompassToolIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  return (
    <>
      <EnterpriseStory />
      <section className="authority-strip" id="expertise">
        <div className="container authority-grid">
          <div>
            <strong>
              ₹2 Cr<span>+</span>
            </strong>
            <p>MSME & agri capital focus</p>
          </div>
          <div>
            <strong>Bank-ready</strong>
            <p>DPRs & feasibility studies</p>
          </div>
          <div>
            <strong>30 sessions</strong>
            <p>Practical entrepreneurship</p>
          </div>
          <div>
            <strong>Kochi. Beyond.</strong>
            <p>Rooted in Kerala. Built for growth.</p>
          </div>
        </div>
      </section>
      <section className="section container pillars-section">
        <div className="section-heading">
          <p className="eyebrow">TWO PILLARS. ONE PURPOSE.</p>
          <h2>
            Good advice opens doors.
            <br />
            Great execution moves you forward.
          </h2>
          <p>
            Whether you’re building your first venture or planning your next
            expansion, we bring clarity to the decisions that matter.
          </p>
        </div>
        <div className="pillars-grid">
          <article className="pillar consulting-pillar">
            <div className="pillar-icon">
              <ChartLineUpIcon size={32} weight="light" />
            </div>
            <p className="small-label">FOR BUSINESSES READY TO GROW</p>
            <h3>
              Expertise for your
              <br />
              next big move.
            </h3>
            <p>
              From project finance and market studies to business setup and
              financial systems. Advisory that stays with you from plan to
              practice.
            </p>
            <div className="pillar-tags">
              <span>Project finance</span>
              <span>Business strategy</span>
              <span>Execution</span>
            </div>
            <ButtonLink href="/consulting">Explore Consulting</ButtonLink>
          </article>
          <article className="pillar academy-pillar">
            <div className="pillar-icon">
              <GraduationCapIcon size={32} weight="light" />
            </div>
            <p className="small-label">FOR FOUNDERS READY TO BUILD</p>
            <h3>
              Learn the business
              <br />
              of doing business.
            </h3>
            <p>
              30 live sessions. Real operating experience. Practical frameworks
              to turn your entrepreneurial ambition into a business that lasts.
            </p>
            <div className="pillar-tags">
              <span>Live learning</span>
              <span>Practical tools</span>
              <span>Founder mindset</span>
            </div>
            <ButtonLink href="/academy" secondary>
              Explore the Academy
            </ButtonLink>
          </article>
        </div>
      </section>
      <section className="section why-section">
        <div className="container why-grid">
          <div className="why-image">
            <Image
              src="/images/consulting.webp"
              alt="Illustrative business planning documents, a navy portfolio and a brass pen"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
            />
            <span className="image-caption">
              A considered approach. A practical way forward.
            </span>
          </div>
          <div className="why-copy">
            <h2>
              Grounded in experience.
              <br />
              Focused on your business.
            </h2>
            <p>
              Real operations teach lessons that theory cannot. We bring that
              perspective to every project and every classroom.
            </p>
            <div className="reason">
              <CompassToolIcon size={26} weight="light" />
              <div>
                <h3>Advice built on doing</h3>
                <p>
                  Hands-on experience across consulting, engineering and
                  business operations.
                </p>
              </div>
            </div>
            <div className="reason">
              <FilesIcon size={26} weight="light" />
              <div>
                <h3>Precision from the outset</h3>
                <p>
                  Research-led reports and structured financial projections that
                  bring your project into focus.
                </p>
              </div>
            </div>
            <div className="reason">
              <ChartLineUpIcon size={26} weight="light" />
              <div>
                <h3>Beyond the business plan</h3>
                <p>
                  Practical support across setup, systems, distribution and the
                  next stage of growth.
                </p>
              </div>
            </div>
            <Link href="/about" className="underlined-link">
              Get to know Prime Axis
            </Link>
          </div>
        </div>
      </section>
      <section className="section container sectors">
        <div className="section-heading">
          <h2>
            Different industries.
            <br />
            The same commitment to clarity.
          </h2>
          <p>
            Our advisory adapts to your business, your market and your
            ambitions.
          </p>
        </div>
        <div className="sector-list">
          {[
            [PlantIcon, "Food processing & agro-industries"],
            [BuildingsIcon, "Manufacturing & engineering"],
            [StorefrontIcon, "Commercial MSMEs"],
            [GlobeHemisphereWestIcon, "Retail, FMCG & exports"],
            [LightbulbIcon, "Startups & emerging ventures"],
          ].map(([Icon, label]) => {
            const SectorIcon = Icon as typeof PlantIcon;
            return (
              <Link href="/consulting" key={label as string}>
                <SectorIcon size={26} weight="light" />
                <span>{label as string}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
