import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={`button ${secondary ? "button-secondary" : "button-primary"} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="page-intro container">
      <p className="eyebrow">
        <span />
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <p className="intro-copy">{children}</p>
    </section>
  );
}

export function ClosingCTA() {
  return (
    <section className="closing">
      <div className="container closing-inner">
        <div>
          <p className="section-label">Let’s talk about your business</p>
          <h2>
            Your next move.
            <br />
            Let’s make it a good one.
          </h2>
        </div>
        <div className="closing-action">
          <p>
            Tell us what you’re planning.
            <br />
            We’ll help you work out the way forward.
          </p>
          <ButtonLink href="/contact">Book a Consultation</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Accordion({
  title,
  number,
  children,
  open = false,
  id,
}: {
  title: string;
  number?: string;
  children: ReactNode;
  open?: boolean;
  id?: string;
}) {
  return (
    <details className="accordion" open={open} id={id}>
      <summary>
        {number && <span className="accordion-number">{number}</span>}
        <span>{title}</span>
        <span className="accordion-toggle" aria-hidden="true" />
      </summary>
      <div className="accordion-content">{children}</div>
    </details>
  );
}
