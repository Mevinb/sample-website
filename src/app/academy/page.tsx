import type { Metadata } from "next";
import { Accordion, PageIntro } from "@/components/ui";
import { curriculum, faqs, currency, offers } from "@/lib/content";
import {
  CurriculumCarousel,
  RegistrationButton,
} from "@/components/academy-interactions";
import {
  CheckIcon,
  ChatsCircleIcon,
  FilesIcon,
  ChalkboardTeacherIcon,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business Academy",
  description:
    "30 live entrepreneurship sessions covering business formation, capital, compliance, operations and growth. Explore the ₹99 introductory webinar.",
};

export default function Academy() {
  return (
    <div className="interior-page academy-page">
      <div className="container academy-opening">
        <div>
          <PageIntro
            eyebrow="Prime Axis Business Academy"
            title={
              <>
                Learn to run
                <br />a real business.
              </>
            }
          >
            The decisions, numbers and systems that make a business work. A
            practical programme for new founders and existing owners.
          </PageIntro>
          <div className="academy-opening-actions">
            <RegistrationButton />
            <a className="underlined-link" href="#curriculum">
              See the curriculum
            </a>
          </div>
        </div>
        <aside className="programme-overview">
          <div className="programme-overview-top">
            <span className="small-label">The business programme</span>
            <span className="programme-status">Live & interactive</span>
          </div>
          <div className="programme-overview-number">
            30
            <span>
              sessions to build
              <br />
              your business knowledge.
            </span>
          </div>
          <div className="programme-overview-bottom">
            <div>
              <strong>6 modules</strong>
              <span>The complete business lifecycle</span>
            </div>
            <div>
              <strong>{currency(offers.programme)}</strong>
              <span>Complete programme fee</span>
            </div>
          </div>
        </aside>
      </div>
      <div className="academy-support-strip">
        <div className="container">
          <span>
            <ChalkboardTeacherIcon size={22} /> Live teaching
          </span>
          <span>
            <ChatsCircleIcon size={22} /> Dedicated Q&A
          </span>
          <span>
            <FilesIcon size={22} /> Templates & checklists
          </span>
        </div>
      </div>
      <section className="container academy-highlights">
        <div>
          <span className="small-label">Who it is for</span>
          <h2>
            Your next stage
            <br />
            starts with understanding.
          </h2>
          <p>
            Build the skills to evaluate an opportunity, organise the finances
            and manage everyday operations.
          </p>
          <ul className="academy-audience">
            {[
              [
                "Aspiring entrepreneurs",
                "Prepare to launch with a considered business plan.",
              ],
              [
                "Business owners",
                "Reduce financial leaks and organise growing operations.",
              ],
              [
                "Family business leaders",
                "Bring modern management systems to the next chapter.",
              ],
            ].map(([title, text]) => (
              <li key={title}>
                <CheckIcon size={18} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <CurriculumCarousel />
      </section>
      <section className="curriculum-section" id="curriculum">
        <div className="container curriculum-layout">
          <div>
            <span className="small-label">The curriculum</span>
            <h2>
              From the first idea
              <br />
              to the next market.
            </h2>
            <p>
              Six connected modules across 30 live sessions. Practical knowledge
              you can apply to your own venture.
            </p>
          </div>
          <div>
            {curriculum.map((module, index) => (
              <Accordion
                key={module.title}
                title={module.title}
                number={`0${index + 1}`}
                open={index === 0}
              >
                <h3>{module.outcome}</h3>
                <p>{module.text}</p>
              </Accordion>
            ))}
          </div>
        </div>
      </section>
      <section className="container programme-pricing">
        <div className="investment">
          <span className="small-label">The complete programme</span>
          <h2>
            Make the next decision
            <br />
            with more confidence.
          </h2>
          <div className="programme-price">
            {currency(offers.programme)}
            <span>30 live sessions · Six practical modules</span>
          </div>
          <ul className="deliverables">
            {[
              "Live interactive sessions and dedicated Q&A",
              "Actionable templates and practical checklists",
              "Business formation, finance, operations and growth",
            ].map((item) => (
              <li key={item}>
                <CheckIcon size={18} />
                {item}
              </li>
            ))}
          </ul>
          <RegistrationButton />
          <p className="pricing-note">
            Bajaj Finserv EMI options for eligible applicants. Enrolled
            participants and alumni can enquire about referral benefits. Batch
            dates and final enrolment details await confirmation.
          </p>
        </div>
        <aside className="webinar-card">
          <span className="small-label">Start with an introduction</span>
          <h2>
            Meet the programme.
            <br />
            Explore the approach.
          </h2>
          <p>
            Join the introductory entrepreneurship webinar before taking the
            next step.
          </p>
          <div className="webinar-price">
            {currency(offers.webinar)}
            <span>Introductory webinar</span>
          </div>
          <div className="webinar-details">
            <span>Live introduction</span>
            <span>Date to be announced</span>
          </div>
          <RegistrationButton webinar secondary />
          <p className="pricing-note">
            Preview only. Registration and payment links will be added after
            confirmation.
          </p>
        </aside>
      </section>
      <section className="container faq-section">
        <div>
          <span className="small-label">Before you join</span>
          <h2>
            Questions,
            <br />
            answered.
          </h2>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <Accordion key={question} title={question}>
              <p>{answer}</p>
            </Accordion>
          ))}
        </div>
      </section>
    </div>
  );
}
