"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CaretLeftIcon,
  CaretRightIcon,
  ChartLineUpIcon,
  CompassToolIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { Modal } from "./site-shell";
import { currency, offers } from "@/lib/content";

export function RegistrationButton({
  webinar = false,
  secondary = false,
}: {
  webinar?: boolean;
  secondary?: boolean;
}) {
  const title = webinar
    ? "Introductory webinar"
    : "30-session business programme";
  return (
    <Modal
      title={title}
      trigger={webinar ? "Explore the ₹99 Webinar" : "Explore Enrolment"}
      triggerClass={`button ${secondary ? "button-secondary" : "button-primary"}`}
    >
      <div className="registration-price">
        {currency(webinar ? offers.webinar : offers.programme)}
        <span>
          {webinar ? "Introductory session" : "30 live sessions + Q&A"}
        </span>
      </div>
      <p>
        {webinar
          ? "A first look at practical entrepreneurship and the Prime Axis approach."
          : "Six practical modules, live Q&A and actionable business templates."}
      </p>
      <div className="notice">
        Registration preview only. Dates and payment links are pending client
        confirmation. No seat has been booked and no payment will be taken.
      </div>
      <Link
        className="button button-primary"
        href={`/contact?type=${webinar ? "webinar" : "academy"}`}
      >
        Preview an Enquiry
      </Link>
    </Modal>
  );
}

const slides = [
  {
    title: "Find your direction.",
    subtitle: "Business formation & market selection",
    description: "Turn an early idea into a clear, considered business model.",
    icon: CompassToolIcon,
    theme: "direction",
  },
  {
    title: "Know your numbers.",
    subtitle: "Capital planning & financial discipline",
    description:
      "Understand costs, working capital and the decisions behind profit.",
    icon: ChartLineUpIcon,
    theme: "numbers",
  },
  {
    title: "Build your systems.",
    subtitle: "People, operations & growth",
    description:
      "Create repeatable ways of working that help your business scale.",
    icon: UsersThreeIcon,
    theme: "systems",
  },
];
export function CurriculumCarousel() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const Icon = slide.icon;
  return (
    <section
      className="curriculum-carousel"
      aria-roledescription="carousel"
      aria-label="Programme highlights"
    >
      <div className={`curriculum-visual ${slide.theme}`} aria-hidden="true">
        <div className="visual-grid" />
        <div className="visual-disc">
          <Icon size={100} weight="thin" />
        </div>
        <span className="visual-orbit" />
        <span className="visual-square" />
      </div>
      <div className="carousel-copy" aria-live="polite">
        <p className="small-label">{slide.subtitle}</p>
        <h3>{slide.title}</h3>
        <p>{slide.description}</p>
      </div>
      <div className="carousel-controls">
        <span>
          {String(index + 1).padStart(2, "0")}{" "}
          <span className="muted">/ 03</span>
        </span>
        <div>
          <button
            className="icon-button"
            aria-label="Previous programme highlight"
            onClick={() =>
              setIndex((index + slides.length - 1) % slides.length)
            }
          >
            <CaretLeftIcon size={20} />
          </button>
          <button
            className="icon-button"
            aria-label="Next programme highlight"
            onClick={() => setIndex((index + 1) % slides.length)}
          >
            <CaretRightIcon size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
