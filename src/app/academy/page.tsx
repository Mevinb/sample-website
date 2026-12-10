import type { Metadata } from "next";
import { Accordion, PageIntro } from "@/components/ui";
import { curriculum, faqs, currency, offers } from "@/lib/content";
import {
  CurriculumCarousel,
  RegistrationButton,
} from "@/components/academy-interactions";
import { CheckIcon, GraduationCapIcon } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business Academy",
  description:
    "30 live entrepreneurship sessions covering business formation, capital, compliance, operations and growth. Explore the ₹99 introductory webinar.",
};

export default function Academy() {
  return (
    <>
      <div className="academy-hero container">
        <PageIntro
          eyebrow="PRIME AXIS BUSINESS ACADEMY"
          title={
            <>
              Don’t just start a business.
              <br />
              <span className="gold-text">Learn to build one.</span>
            </>
          }
        >
          Practical business knowledge. Real operating experience. A structured
          programme for founders ready to move from ambition to action.
        </PageIntro>
        <div className="academy-hero-bottom">
          <div className="hero-actions">
            <RegistrationButton />
            <a className="underlined-link" href="#curriculum">
              Explore the curriculum
            </a>
          </div>
          <div className="academy-facts">
            <span>
              <strong>30</strong> live sessions
            </span>
            <span>
              <strong>6</strong> practical modules
            </span>
            <span>
              <strong>1</strong> clearer way forward
            </span>
          </div>
        </div>
      </div>
      <section className="section container academy-intro-grid">
        <div>
          <h2>
            Experience is a good teacher.
            <br />A clear framework helps.
          </h2>
          <p>
            Starting and running a business brings decisions that textbooks
            rarely prepare you for. The Prime Axis Business Academy brings them
            into the classroom.
          </p>
          <p>
            Learn the practical mechanics of compliance, capital, staffing, cost
            control and market access through 30 live interactive sessions.
          </p>
          <div className="audience-list">
            <h3>Built for your next chapter</h3>
            <p>
              <CheckIcon size={18} /> Aspiring entrepreneurs preparing to launch
            </p>
            <p>
              <CheckIcon size={18} /> Business owners ready to systematise and
              scale
            </p>
            <p>
              <CheckIcon size={18} /> Next-generation family business leaders
            </p>
          </div>
        </div>
        <CurriculumCarousel />
      </section>
      <section className="curriculum-section" id="curriculum">
        <div className="container curriculum-layout">
          <div>
            <p className="eyebrow">THE CURRICULUM</p>
            <h2>
              The foundations.
              <br />
              The finances.
              <br />
              The way forward.
            </h2>
            <p>
              Six connected modules across 30 sessions. Each designed to help
              you make better business decisions.
            </p>
          </div>
          <div>
            {curriculum.map((module, i) => (
              <Accordion
                key={module.title}
                title={module.title}
                number={`0${i + 1}`}
                open={i === 0}
              >
                <h3>{module.outcome}</h3>
                <p>{module.text}</p>
              </Accordion>
            ))}
          </div>
        </div>
      </section>
      <section className="section container programme-pricing">
        <div className="investment">
          <GraduationCapIcon size={36} weight="light" />
          <p className="eyebrow">AN INVESTMENT IN YOUR NEXT CHAPTER</p>
          <h2>
            Practical skills.
            <br />
            Lasting perspective.
          </h2>
          <div className="programme-price">
            {currency(offers.programme)}
            <span>Complete 30-session programme</span>
          </div>
          <ul className="deliverables">
            {[
              "Live interactive sessions and dedicated Q&A",
              "Actionable templates and practical checklists",
              "Six modules covering the business lifecycle",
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
          <div className="webinar-label">YOUR FIRST STEP</div>
          <h2>
            A small introduction.
            <br />A bigger perspective.
          </h2>
          <p>
            Get a first look at the programme and our approach to practical
            entrepreneurship.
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
      <section className="section container faq-section">
        <h2>A little more clarity.</h2>
        <div>
          {faqs.map(([question, answer]) => (
            <Accordion key={question} title={question}>
              <p>{answer}</p>
            </Accordion>
          ))}
        </div>
      </section>
    </>
  );
}
