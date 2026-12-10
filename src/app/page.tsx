import Link from "next/link";
import { ClientShowcase } from "@/components/client-showcase";
import { EnterpriseStory } from "@/components/enterprise-story";
import { BrandMark } from "@/components/brand-logo";
import { ButtonLink, ClosingCTA } from "@/components/ui";
import { services, offers, currency } from "@/lib/content";
import {
  ChartLineUpIcon,
  GraduationCapIcon,
  BuildingsIcon,
  PlantIcon,
  StorefrontIcon,
  LightbulbIcon,
  GlobeHemisphereWestIcon,
  CheckIcon,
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
            <p>MSME & agricultural loan focus</p>
          </div>
          <div>
            <strong>Bank-ready</strong>
            <p>Project reports & feasibility studies</p>
          </div>
          <div>
            <strong>30 live sessions</strong>
            <p>Practical entrepreneurship education</p>
          </div>
          <div>
            <strong>Edappally, Kochi</strong>
            <p>A local partner. A wider perspective.</p>
          </div>
        </div>
      </section>
      <section className="section container pathways-section">
        <div className="section-heading">
          <p className="eyebrow">A PARTNER FOR YOUR NEXT MOVE</p>
          <h2>
            Two ways forward.
            <br />
            <span className="accent-text">One clear purpose.</span>
          </h2>
          <p>
            Expert support for your business. Practical knowledge for your
            journey as a founder.
          </p>
        </div>
        <div className="pathways-grid">
          <article className="pathway-advisory">
            <div className="pathway-top">
              <ChartLineUpIcon size={32} weight="light" />
              <span>CONSULTING</span>
            </div>
            <h3>
              Good decisions.
              <br />
              Stronger businesses.
            </h3>
            <p>
              Bring your capital, markets and operations into focus with advice
              grounded in real business experience.
            </p>
            <div className="pathway-points">
              <span>
                <CheckIcon size={16} /> Project finance & DPRs
              </span>
              <span>
                <CheckIcon size={16} /> Setup, systems & growth
              </span>
            </div>
            <ButtonLink href="/consulting">Explore Consulting</ButtonLink>
            <span className="pathway-watermark" aria-hidden="true">
              <BrandMark />
            </span>
          </article>
          <article className="pathway-academy">
            <div className="pathway-top">
              <GraduationCapIcon size={32} weight="light" />
              <span>BUSINESS ACADEMY</span>
            </div>
            <h3>
              Learn the business
              <br />
              of building a business.
            </h3>
            <p>
              30 live sessions to connect your ambition with the financial,
              operational and commercial skills you need.
            </p>
            <div className="academy-preview">
              <strong>30</strong>
              <span>
                live sessions
                <br />
                six practical modules
              </span>
            </div>
            <ButtonLink href="/academy" secondary>
              Explore the Academy
            </ButtonLink>
          </article>
        </div>
      </section>
      <section className="home-services">
        <div className="container">
          <div className="section-heading">
            <h2>
              The right expertise,
              <br />
              at the right turn.
            </h2>
            <p>
              From your first project plan to your next phase of expansion, find
              the support your business needs.
            </p>
          </div>
          <div className="home-service-grid">
            {services.map((service, i) => (
              <Link
                href={`/consulting#${service.id}`}
                className="home-service"
                key={service.id}
              >
                <span className="service-index">0{i + 1}</span>
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.short}</p>
                </div>
                <span className="service-plus" aria-hidden="true">
                  +
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section container brand-story">
        <div className="brand-story-art">
          <div className="brand-art-axis axis-horizontal" />
          <div className="brand-art-axis axis-vertical" />
          <span className="compass-label compass-north">N</span>
          <span className="compass-label compass-east">E</span>
          <BrandMark />
          <div className="brand-art-caption">
            A clear direction changes everything.
          </div>
        </div>
        <div className="brand-story-copy">
          <p className="eyebrow">THE PRIME AXIS PERSPECTIVE</p>
          <h2>
            Ambition needs
            <br />a sense of direction.
          </h2>
          <p>
            We help you see the whole picture: the opportunity, the numbers, the
            decisions and the practical steps ahead.
          </p>
          <div className="home-principles">
            <div>
              <span>01</span>
              <h3>Experience behind the advice.</h3>
              <p>
                Hands-on knowledge of building and operating real enterprises.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Clarity before commitment.</h3>
              <p>
                Research, financial projections and practical roadmaps to guide
                your decisions.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Support beyond the plan.</h3>
              <p>A partner across setup, systems, market access and growth.</p>
            </div>
          </div>
          <Link href="/about" className="underlined-link">
            Meet Prime Axis Solutions
          </Link>
        </div>
      </section>
      <ClientShowcase />
      <section className="sector-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              Your industry.
              <br />
              Our full attention.
            </h2>
            <p>
              Focused advisory for businesses at different stages, across
              different markets.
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
                  <SectorIcon size={27} weight="light" />
                  <span>{label as string}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="container home-webinar">
        <div>
          <span className="small-label">START WITH A CONVERSATION</span>
          <h2>
            A fresh perspective
            <br />
            on entrepreneurship.
          </h2>
          <p>
            Get to know the Prime Axis approach in our introductory business
            webinar.
          </p>
        </div>
        <div className="home-webinar-action">
          <span className="home-webinar-price">
            {currency(offers.webinar)}
            <small>Introductory webinar</small>
          </span>
          <ButtonLink href="/academy">Discover the Webinar</ButtonLink>
          <p>Date to be announced</p>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
