"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ListIcon, XIcon, MapPinIcon, ClockIcon } from "@phosphor-icons/react";
import { company } from "@/lib/content";

const navigation = [
  ["/", "Home"],
  ["/consulting", "Consulting"],
  ["/academy", "Business Academy"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Prime Axis Solutions home">
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        PRIME AXIS<small>S O L U T I O N S</small>
      </span>
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (
        !nav.current?.contains(event.target as Node) &&
        !toggle.current?.contains(event.target as Node)
      )
        setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);
  return (
    <>
      {" "}
      <header className="site-header">
        <div className="header-inner container">
          <Wordmark />
          <button
            ref={toggle}
            className="menu-toggle icon-button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <XIcon size={24} /> : <ListIcon size={24} />}
          </button>
          <nav
            ref={nav}
            id="main-navigation"
            aria-label="Main navigation"
            className={open ? "main-nav is-open" : "main-nav"}
          >
            {navigation.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              className="button button-primary nav-cta"
              href="/contact"
              onClick={() => setOpen(false)}
            >
              Book a Consultation
            </Link>
          </nav>
        </div>
      </header>
      {path !== "/contact" && (
        <div className="mobile-quick-action">
          <span>
            {path === "/academy"
              ? "Your next chapter starts here."
              : "Let’s discuss your next move."}
          </span>
          <Link
            href={path === "/academy" ? "/contact?type=academy" : "/contact"}
            className="button button-primary"
          >
            {path === "/academy" ? "Enquire Now" : "Book a Consultation"}
          </Link>
        </div>
      )}
    </>
  );
}

export function Modal({
  title,
  trigger,
  children,
  triggerClass = "text-button",
}: {
  title: string;
  trigger: ReactNode;
  children: ReactNode;
  triggerClass?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  function close() {
    dialog.current?.close();
    button.current?.focus();
  }
  return (
    <>
      <button
        ref={button}
        className={triggerClass}
        onClick={() => dialog.current?.showModal()}
      >
        {trigger}
      </button>
      <dialog
        ref={dialog}
        className="modal"
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => button.current?.focus()}
      >
        <div className="modal-inner">
          <button
            className="icon-button modal-close"
            aria-label="Close dialog"
            onClick={close}
          >
            <XIcon size={24} />
          </button>
          <p className="eyebrow">WEBSITE PREVIEW</p>
          <h2>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Wordmark />
            <p>{company.tagline}</p>
            <p className="footer-description">
              Strategic advisory and practical business education. Built around
              your next move.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.slice(1).map(([href, name]) => (
              <Link key={href} href={href}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Let’s connect</h3>
            <a href={`mailto:${company.consultingEmail}`}>
              {company.consultingEmail}
            </a>
            <p>
              <MapPinIcon size={17} /> Edappally, Kochi, Kerala
            </p>
            <p>
              <ClockIcon size={17} /> Mon – Sat · 10 AM – 7:30 PM
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Prime Axis Solutions</p>
          <div>
            {["Privacy Policy", "Terms & Conditions", "Refund Policy"].map(
              (title) => (
                <Modal key={title} title={title} trigger={title}>
                  <p>Content pending client approval.</p>
                  <p>
                    This local demo does not collect enquiries, process payments
                    or store form entries.
                  </p>
                </Modal>
              ),
            )}
          </div>
          <span className="demo-label">CLIENT PREVIEW</span>
        </div>
      </div>
    </footer>
  );
}
