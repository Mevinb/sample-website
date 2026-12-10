import Link from "next/link";
import { LandingHero } from "@/components/landing-hero";
import { ClientShowcase } from "@/components/client-showcase";
import { ButtonLink, ClosingCTA } from "@/components/ui";
import { RegistrationButton } from "@/components/academy-interactions";
import { services, currency, offers } from "@/lib/content";
import {
  ChartLineUpIcon,
  FileTextIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  CheckIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  return (
    <>
      <LandingHero />
      <ClientShowcase />
      <section className="home-expertise container" id="expertise">
        <div className="expertise-heading">
          <p className="section-label">Business advisory</p>
          <h2>
            Good decisions start
            <br />
            with the right advice.
          </h2>
          <p>
            A practical partner for the financial, commercial and operational
            decisions ahead of you.
          </p>
        </div>
        <div className="expertise-features">
          <Link href="/consulting#loans" className="finance-feature">
            <ChartLineUpIcon size={32} weight="light" />
            <h3>
              Capital for your
              <br />
              next chapter.
            </h3>
            <p>
              MSME and agricultural loan facilitation, built around a clear
              financial plan.
            </p>
            <div className="finance-focus">
              <strong>₹2 Cr+</strong>
              <span>Project financing focus</span>
            </div>
            <span className="feature-link">Explore loan advisory</span>
          </Link>
          <div className="support-features">
            <Link href="/consulting#dpr">
              <FileTextIcon size={26} weight="light" />
              <div>
                <h3>A plan worth backing.</h3>
                <p>
                  Detailed Project Reports and market studies that put your
                  opportunity into perspective.
                </p>
                <span className="feature-link">DPRs & feasibility studies</span>
              </div>
            </Link>
            <Link href="/consulting#setup">
              <BriefcaseIcon size={26} weight="light" />
              <div>
                <h3>From plan to practice.</h3>
                <p>
                  Setup roadmaps, accounting systems, compliance and the
                  foundations of an organised business.
                </p>
                <span className="feature-link">Setup & operations</span>
              </div>
            </Link>
          </div>
        </div>
        <div className="home-all-services">
          <p>Support at every stage of your business.</p>
          <div>
            {services.map((service) => (
              <Link key={service.id} href={`/consulting#${service.id}`}>
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="home-academy">
        <div className="container academy-promotion">
          <div className="academy-promotion-copy">
            <p className="section-label">Prime Axis Business Academy</p>
            <h2>
              Build your knowledge.
              <br />
              Then build your business.
            </h2>
            <p>
              Practical business education for aspiring founders, owners and the
              next generation of family business leaders.
            </p>
            <ButtonLink href="/academy">Explore the Academy</ButtonLink>
          </div>
          <div className="academy-programme">
            <div className="programme-heading">
              <GraduationCapIcon size={30} weight="light" />
              <span>
                Learn with people
                <br />
                who run businesses.
              </span>
            </div>
            <div className="programme-duration">
              <strong>{offers.sessions}</strong>
              <span>
                live interactive
                <br />
                sessions
              </span>
            </div>
            <ul>
              {[
                "Business formation & compliance",
                "Capital, costing & financial discipline",
                "People, operations & market access",
              ].map((item) => (
                <li key={item}>
                  <CheckIcon size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="programme-investment">
              <span>Complete programme</span>
              <strong>{currency(offers.programme)}</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="home-approach container">
        <div>
          <p className="section-label">The way we work</p>
          <h2>
            Clear thinking.
            <br />
            Real progress.
          </h2>
          <p>
            Every engagement starts with your business. We take time to
            understand what you’re building and what needs to happen next.
          </p>
          <Link className="underlined-link" href="/about">
            Meet Prime Axis
          </Link>
        </div>
        <ol className="approach-steps">
          {[
            [
              "Understand",
              "Your business, your ambitions and the decisions in front of you.",
            ],
            [
              "Plan",
              "Research, financial structure and a roadmap you can work with.",
            ],
            [
              "Execute",
              "Coordination and practical support to put the plan into action.",
            ],
          ].map(([title, text], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="webinar-invitation container">
        <div>
          <p className="section-label">A first step into business</p>
          <h2>
            A fresh perspective.
            <br />
            For {currency(offers.webinar)}.
          </h2>
          <p>
            Meet the Prime Axis approach in our introductory entrepreneurship
            webinar.
          </p>
        </div>
        <div>
          <RegistrationButton webinar />
          <p>Live introduction. Date to be announced.</p>
          <Link href="/academy" className="underlined-link">
            See the programme
          </Link>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
