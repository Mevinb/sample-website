"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircleIcon, InfoIcon } from "@phosphor-icons/react";
import { services, type EnquiryType } from "@/lib/content";

const types: { id: EnquiryType; title: string }[] = [
  { id: "consulting", title: "Business consulting" },
  { id: "academy", title: "Business Academy" },
  { id: "webinar", title: "₹99 webinar" },
];
const isType = (value: string | null): value is EnquiryType =>
  types.some((item) => item.id === value);

export function EnquiryForm() {
  const params = useSearchParams();
  const requestedType = params.get("type");
  const requestedService = params.get("service");
  const [type, setType] = useState<EnquiryType>(
    isType(requestedType) ? requestedType : "consulting",
  );
  const [service, setService] = useState(
    services.some((item) => item.id === requestedService)
      ? requestedService!
      : "",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<{
    name: string;
    type: string;
    service?: string;
  } | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    setType(isType(requestedType) ? requestedType : "consulting");
    setService(
      services.some((item) => item.id === requestedService)
        ? requestedService!
        : "",
    );
    setPreview(null);
    setErrors({});
  }, [requestedType, requestedService]);
  useEffect(() => {
    if (preview) confirmation.current?.focus();
  }, [preview]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const text = (key: string) => String(values.get(key) || "").trim();
    const next: Record<string, string> = {};
    if (!text("name")) next.name = "Please enter your full name.";
    const phone = text("phone").replace(/[\s()+.-]/g, "");
    if (!/^\d{7,15}$/.test(phone))
      next.phone =
        "Enter a valid phone number, including your country code if needed.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email")))
      next.email = "Please enter a valid email address.";
    if (!text("location"))
      next.location = "Please enter your city or location.";
    if (type === "consulting" && !service)
      next.service = "Choose the service you would like to discuss.";
    if (!text("message")) next.message = "Tell us a little about your enquiry.";
    setErrors(next);
    if (Object.keys(next).length) {
      setPreview(null);
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
          ?.focus(),
      );
      return;
    }
    // Deliberately local: no fetch, server action, storage or analytics.
    setPreview({
      name: text("name"),
      type: types.find((item) => item.id === type)!.title,
      service:
        type === "consulting"
          ? services.find((item) => item.id === service)?.name
          : undefined,
    });
  }
  function error(id: string) {
    return errors[id] ? (
      <span className="field-error" id={`${id}-error`}>
        {errors[id]}
      </span>
    ) : null;
  }
  const aria = (id: string) => ({
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form
      className="enquiry-form"
      ref={form}
      onSubmit={submit}
      noValidate
      autoComplete="off"
    >
      <fieldset disabled={!hydrated}>
        <legend className="form-title">Tell us about your next move.</legend>
        <p className="form-description">
          Select what you’re interested in, then share a few details.
        </p>
        <div
          className="enquiry-types"
          role="radiogroup"
          aria-label="Enquiry type"
        >
          {types.map((item) => (
            <label className={type === item.id ? "selected" : ""} key={item.id}>
              <input
                type="radio"
                name="type"
                value={item.id}
                checked={type === item.id}
                onChange={() => {
                  setType(item.id);
                  setErrors({});
                  setPreview(null);
                }}
              />
              <span>{item.title}</span>
            </label>
          ))}
        </div>
        <p className="required-note">Fields marked * are required.</p>
        <div className="form-grid">
          <label>
            Full name *
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              placeholder="Your full name"
              {...aria("name")}
            />
            {error("name")}
          </label>
          <label>
            Phone / WhatsApp *
            <input
              name="phone"
              autoComplete="tel"
              type="tel"
              required
              maxLength={24}
              placeholder="Your contact number"
              {...aria("phone")}
            />
            {error("phone")}
          </label>
          <label>
            Email address *
            <input
              name="email"
              autoComplete="email"
              type="email"
              required
              maxLength={254}
              placeholder="you@company.com"
              {...aria("email")}
            />
            {error("email")}
          </label>
          <label>
            City / location *
            <input
              name="location"
              autoComplete="address-level2"
              required
              maxLength={150}
              placeholder="City and state"
              {...aria("location")}
            />
            {error("location")}
          </label>
          {type === "consulting" && (
            <>
              <label className="full-field">
                Company / proposed venture
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={180}
                  placeholder="Your business or venture name"
                />
              </label>
              <label>
                Service required *
                <select
                  name="service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    setPreview(null);
                  }}
                  required
                  {...aria("service")}
                >
                  <option value="">Choose a service</option>
                  {services.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                {error("service")}
              </label>
              <label>
                Estimated project outlay
                <select name="outlay" defaultValue="">
                  <option value="">Select if known</option>
                  {[
                    "₹50 Lakhs – ₹2 Crore",
                    "₹2 Crore – ₹5 Crore",
                    "₹5 Crore – ₹10 Crore",
                    "Above ₹10 Crore",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </>
          )}
          <label className="full-field">
            {type === "consulting" ? "Brief project summary" : "Your enquiry"} *
            <textarea
              name="message"
              rows={4}
              required
              maxLength={2500}
              placeholder={
                type === "consulting"
                  ? "What are you planning, and where would you like support?"
                  : "What would you like to know about the programme?"
              }
              {...aria("message")}
            />
            {error("message")}
          </label>
        </div>
        <div className="form-notice">
          <InfoIcon size={20} />
          <p>
            This is a website preview. Your details stay in this page and are
            not sent or saved.
          </p>
        </div>
        <button className="button button-primary" type="submit">
          Preview enquiry
        </button>
        {preview && (
          <div
            className="form-confirmation"
            role="status"
            ref={confirmation}
            tabIndex={-1}
          >
            <CheckCircleIcon size={28} />
            <div>
              <h3>Your preview is ready, {preview.name}.</h3>
              <p>
                {preview.type}
                {preview.service ? ` · ${preview.service}` : ""}
              </p>
              <strong>Demo only — your enquiry has not been sent.</strong>
              <p>No appointment, registration or payment has been made.</p>
            </div>
          </div>
        )}
      </fieldset>
    </form>
  );
}
