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
    "Discuss your project with Prime Axis Solutions in Edappally, Kochi, or enquire about the Business Academy.",
};

export default function Contact() {
  return (
    <div className="interior-page contact-page">
      <PageIntro
        eyebrow="Contact Prime Axis"
        title={
          <>
            Tell us what
            <br />
            you’re building.
          </>
        }
      >
        A new venture, an expansion plan or a question about the Academy. Start
        with the details, and let’s explore the next step.
      </PageIntro>
      <section className="container contact-layout">
        <aside className="contact-details">
          <h2>Start a conversation.</h2>
          <p>
            Our team is based in Edappally, Kochi. In-person consultations are
            arranged by appointment.
          </p>
          <div className="contact-item">
            <EnvelopeSimpleIcon size={23} />
            <div>
              <h3>Email</h3>
              <a href={`mailto:${company.consultingEmail}`}>
                {company.consultingEmail}
              </a>
              <a href={`mailto:${company.academyEmail}`}>
                {company.academyEmail}
              </a>
            </div>
          </div>
          <div className="contact-item">
            <MapPinIcon size={23} />
            <div>
              <h3>Office</h3>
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
            <ClockIcon size={23} />
            <div>
              <h3>Working hours</h3>
              <p>
                Monday – Saturday
                <br />
                10:00 AM – 7:30 PM IST
              </p>
            </div>
          </div>
          <div className="contact-item">
            <PhoneIcon size={23} />
            <div>
              <h3>Phone & WhatsApp</h3>
              <span className="pending-note">
                Contact number pending confirmation.
              </span>
            </div>
          </div>
          <div className="map-placeholder">
            <MapPinIcon size={28} />
            <strong>Edappally, Kochi</strong>
            <span>
              The office map will be added once the exact location is confirmed.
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
    </div>
  );
}
