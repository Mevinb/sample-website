import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { company } from "@/lib/content";
import {
  MapPinIcon,
  EnvelopeSimpleIcon,
  ClockIcon,
  PhoneIcon,
} from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Explore a consultation with Prime Axis Solutions in Edappally, Kochi, or enquire about the Business Academy.",
};

export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S START A CONVERSATION"
        title={
          <>
            Your next chapter
            <br />
            <span className="gold-text">starts with clarity.</span>
          </>
        }
      >
        Tell us where you are and where you want to go. We’ll help you
        understand the way forward.
      </PageIntro>
      <section className="container contact-layout">
        <aside className="contact-details">
          <h2>
            Good advice begins
            <br />
            with listening.
          </h2>
          <p>
            Connect with our Edappally team for project advisory, business setup
            or entrepreneurship education.
          </p>
          <div className="contact-item">
            <MapPinIcon size={23} weight="light" />
            <div>
              <h3>Visit us</h3>
              <p>
                Prime Axis Solutions
                <br />
                {company.location}
              </p>
              <span className="pending-note">
                Street address and office map pending confirmation.
              </span>
            </div>
          </div>
          <div className="contact-item">
            <EnvelopeSimpleIcon size={23} weight="light" />
            <div>
              <h3>Write to us</h3>
              <a href={`mailto:${company.consultingEmail}`}>
                {company.consultingEmail}
              </a>
              <a href={`mailto:${company.academyEmail}`}>
                {company.academyEmail}
              </a>
            </div>
          </div>
          <div className="contact-item">
            <ClockIcon size={23} weight="light" />
            <div>
              <h3>Consultation hours</h3>
              <p>
                Monday – Saturday
                <br />
                10:00 AM – 7:30 PM IST
              </p>
              <span className="pending-note">
                In-person meetings by prior appointment.
              </span>
            </div>
          </div>
          <div className="contact-item">
            <PhoneIcon size={23} weight="light" />
            <div>
              <h3>Phone & WhatsApp</h3>
              <span className="pending-note">
                Contact number pending confirmation.
              </span>
            </div>
          </div>
          <div className="map-placeholder">
            <div className="map-pattern" aria-hidden="true" />
            <MapPinIcon size={32} weight="light" />
            <strong>Edappally, Kochi</strong>
            <span>
              Office map will appear here once
              <br />
              the exact location is confirmed.
            </span>
          </div>
        </aside>
        <Suspense
          fallback={
            <div className="form-loading" role="status">
              Loading enquiry preview…
            </div>
          }
        >
          <EnquiryForm />
        </Suspense>
      </section>
    </>
  );
}
