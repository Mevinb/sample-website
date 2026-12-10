import type { Metadata } from "next";
import { Accordion, PageIntro } from "@/components/ui";
import { curriculum, faqs, currency, offers } from "@/lib/content";
import {
  CurriculumCarousel,
  RegistrationButton,
} from "@/components/academy-interactions";
import {
  CheckIcon,
  GraduationCapIcon,
  ChalkboardTeacherIcon,
  FilesIcon,
  ChatsCircleIcon,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Business Academy",
  description:
    "30 live entrepreneurship sessions covering business formation, capital, compliance, operations and growth. Explore the ₹99 introductory webinar.",
};

export default function Academy() {
  return (
    <div className="interior-page academy-page">
      <div className="academy-hero">
        <div className="container academy-opening">
          <div>
            <PageIntro
              eyebrow="PRIME AXIS BUSINESS ACADEMY"
              title={
                <>
                  Don’t just start a business.
                  <br />
                  <span className="accent-text">Learn to build one.</span>
                </>
              }
            >
              Practical knowledge for real business decisions. A structured
              programme for founders ready to turn ambition into action.
            </PageIntro>
            <div className="hero-actions">
              <RegistrationButton />
              <a className="underlined-link" href="#curriculum">
                Explore the curriculum
              </a>
            </div>
          </div>
          <CurriculumCarousel />
        </div>
        <div className="container academy-facts">
          <span>
            <strong>30</strong> live interactive sessions
          </span>
          <span>
            <strong>6</strong> connected modules
          </span>
          <span>
            <strong>Real-world</strong> frameworks & business tools
          </span>
        </div>
      </div>
      <section className="section container academy-intro-grid">
        <div>
          <p className="small-label">LEARNING WITH A DIRECTION</p>
          <h2>
            Build your understanding.
            <br />
            Then build your business.
          </h2>
          <p>
            Starting and running a business brings decisions that textbooks
            rarely prepare you for. Prime Axis brings real operating experience
            into the classroom.
          </p>
          <p>
            Learn the practical mechanics of compliance, capital, staffing, cost
            control and market access through live sessions and focused Q&A.
          </p>
        </div>
        <div className="audience-list">
          <h3>Wherever your journey begins.</h3>
          <div>
            <CheckIcon size={19} />
            <p>
              <strong>Aspiring entrepreneurs</strong>Prepare to launch with a
              considered plan.
            </p>
          </div>
          <div>
            <CheckIcon size={19} />
            <p>
              <strong>Small & medium business owners</strong>Systematise
              operations and prepare to scale.
            </p>
          </div>
          <div>
            <CheckIcon size={19} />
            <p>
              <strong>Family business leaders</strong>Bring a fresh perspective
              to the next chapter.
            </p>
          </div>
        </div>
      </section>
      <section className="curriculum-section" id="curriculum">
        <div className="container curriculum-layout">
          <div>
            <p className="eyebrow">THE CURRICULUM</p>
            <h2>
              From the foundations
              <br />
              to the next market.
            </h2>
            <p>
              Six connected modules across 30 sessions. Each gives you practical
              ways to make better business decisions.
            </p>
            <div className="curriculum-benefits">
              <span>
                <ChalkboardTeacherIcon size={22} />
                Live learning
              </span>
              <span>
                <ChatsCircleIcon size={22} />
                Dedicated Q&A
              </span>
              <span>
                <FilesIcon size={22} />
                Practical formats
              </span>
            </div>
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
          <GraduationCapIcon size={34} weight="light" />
          <p className="small-label">THE COMPLETE PROGRAMME</p>
          <h2>
            Invest in a<br />
            clearer perspective.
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
          <div className="webinar-label">BEGIN WITH AN INTRODUCTION</div>
          <h2>
            A first step.
            <br />A fresh direction.
          </h2>
          <p>
            Explore the programme and our approach to practical entrepreneurship
            in the introductory webinar.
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
        <div>
          <p className="small-label">BEFORE YOU BEGIN</p>
          <h2>A little more clarity.</h2>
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
