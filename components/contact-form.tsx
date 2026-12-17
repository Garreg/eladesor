"use client";

import { useRef, useState } from "react";
import {
  errorMessage,
  hasErrors,
  sentMessage,
  validateEnquiry,
  type EnquiryResult,
  type FieldErrors,
} from "@/lib/enquiry";

const initial = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<EnquiryResult | null>(null);
  const [pending, setPending] = useState(false);
  const submissionId = useRef<string | null>(null);

  function update(key: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = {
      name: values.name,
      email: values.email,
      organisation: values.organisation,
      message: values.message,
      leaveBlank: String(form.get("leave_blank") ?? ""),
      submissionId: submissionId.current ?? crypto.randomUUID(),
    };
    submissionId.current = fields.submissionId;
    const nextErrors = validateEnquiry(fields);
    setErrors(nextErrors);
    setStatus(null);
    if (hasErrors(nextErrors)) return;

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          organisation: fields.organisation,
          message: fields.message,
          leave_blank: fields.leaveBlank,
          submissionId: fields.submissionId,
        }),
      });
      const body = (await response.json()) as EnquiryResult;
      setStatus(body);
      if (body.ok) {
        setValues(initial);
        submissionId.current = null;
      } else if (body.status === "invalid") {
        setErrors(body.errors);
      } else if (body.status !== "error") {
        submissionId.current = null;
      }
    } catch {
      setStatus({ ok: false, status: "error", message: errorMessage });
    } finally {
      setPending(false);
    }
  }

  const notice =
    status && !status.ok && status.status !== "invalid"
      ? status.message
      : status?.ok
        ? sentMessage
        : null;

  return (
    <form className="relative grid max-w-xl gap-4" action="/api/contact" method="post" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this field blank
          <input type="text" name="leave_blank" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm" htmlFor="enquiry-name">
        Name
        <input
          id="enquiry-name"
          className="field"
          name="name"
          autoComplete="name"
          maxLength={80}
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "enquiry-name-error" : undefined}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name ? (
          <span id="enquiry-name-error" className="text-danger">
            {errors.name}
          </span>
        ) : null}
      </label>
      <label className="grid gap-1.5 text-sm" htmlFor="enquiry-email">
        Email
        <input
          id="enquiry-email"
          className="field"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          onChange={(event) => update("email", event.target.value)}
        />
        {errors.email ? (
          <span id="enquiry-email-error" className="text-danger">
            {errors.email}
          </span>
        ) : null}
      </label>
      <label className="grid gap-1.5 text-sm" htmlFor="enquiry-organisation">
        Organisation <span className="text-muted">(optional)</span>
        <input
          id="enquiry-organisation"
          className="field"
          name="organisation"
          autoComplete="organization"
          maxLength={120}
          value={values.organisation}
          aria-invalid={errors.organisation ? true : undefined}
          aria-describedby={errors.organisation ? "enquiry-organisation-error" : undefined}
          onChange={(event) => update("organisation", event.target.value)}
        />
        {errors.organisation ? (
          <span id="enquiry-organisation-error" className="text-danger">
            {errors.organisation}
          </span>
        ) : null}
      </label>
      <label className="grid gap-1.5 text-sm" htmlFor="enquiry-message">
        Message
        <textarea
          id="enquiry-message"
          className="field"
          name="message"
          maxLength={2000}
          value={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <span id="enquiry-message-error" className="text-danger">
            {errors.message}
          </span>
        ) : null}
      </label>
      <button type="submit" className="btn-primary justify-self-start" disabled={pending} aria-busy={pending}>
        {pending ? "Sending" : "Send enquiry"}
      </button>
      <p className={notice ? "notice text-sm" : "sr-only"} aria-live="polite">
        {notice ?? ""}
      </p>
      <noscript>
        <p className="text-sm text-muted">Without JavaScript, the form still posts and shows the result on the next page.</p>
      </noscript>
    </form>
  );
}
