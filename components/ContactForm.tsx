"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CHANNELS,
  MONTHLY_VOLUMES,
  RATE_LIMIT_MESSAGE,
  ROLES,
  SEND_FAILURE_MESSAGE,
  VALIDATION_MESSAGE,
  USER_FIELDS,
  emptyContactForm,
  validateContactForm,
  type ContactFormValues,
  type FieldErrors,
  type UserField,
} from "@/lib/contact";

const FIELD_ORDER: UserField[] = [...USER_FIELDS];

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (succeeded) successHeading.current?.focus();
  }, [succeeded]);

  function fieldId(field: UserField | "companyWebsite") {
    return `${formId}-${field}`;
  }

  function update<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (!isUserField(key) || (!submitted && !errors[key])) return;
    const validated = validateContactForm(next);
    setErrors((current) => ({ ...current, [key]: validated[key] }));
  }

  function showFieldError(field: UserField) {
    const value = values[field];
    const hasContent = Array.isArray(value) ? value.length > 0 : value.trim().length > 0;
    if (!submitted && !hasContent) return;
    const next = validateContactForm(values);
    setErrors((current) => ({ ...current, [field]: next[field] }));
  }

  function toggleChannel(channel: string) {
    const channels = values.channels.includes(channel)
      ? values.channels.filter((item) => item !== channel)
      : [...values.channels, channel];
    update("channels", channels);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitted(true);
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setFormError(null);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify(values),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (response.status === 400) {
        const fields = readFieldErrors(payload);
        setErrors(fields);
        if (Object.keys(fields).length === 0) {
          setFormError(readError(payload) ?? VALIDATION_MESSAGE);
        }
        const first = FIELD_ORDER.find((field) => fields[field]);
        if (first) document.getElementById(fieldId(first))?.focus();
        return;
      }

      if (response.status === 429) {
        setFormError(readError(payload) ?? RATE_LIMIT_MESSAGE);
        return;
      }

      if (!response.ok || !isSuccess(payload)) {
        setFormError(readError(payload) ?? SEND_FAILURE_MESSAGE);
        return;
      }

      setSucceeded(true);
    } catch {
      setFormError(SEND_FAILURE_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  }

  if (succeeded) {
    return (
      <div className="form-status form-status--success" role="status">
        <h2 ref={successHeading} tabIndex={-1}>
          Request received
        </h2>
        <p>Thanks. We received your request and will follow up.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate aria-busy={submitting}>
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor={fieldId("companyWebsite")}>Company website</label>
        <input
          id={fieldId("companyWebsite")}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => update("companyWebsite", event.target.value)}
        />
      </div>

      <Field
        id={fieldId("fullName")}
        label="Full name"
        required
        error={errors.fullName}
      >
        <input
          id={fieldId("fullName")}
          name="fullName"
          className="form-input"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={values.fullName}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? errorId(fieldId("fullName")) : undefined}
          disabled={submitting}
          onChange={(event) => update("fullName", event.target.value)}
          onBlur={() => showFieldError("fullName")}
        />
      </Field>

      <Field id={fieldId("email")} label="Work email" required error={errors.email}>
        <input
          id={fieldId("email")}
          name="email"
          className="form-input"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? errorId(fieldId("email")) : undefined}
          disabled={submitting}
          onChange={(event) => update("email", event.target.value)}
          onBlur={() => showFieldError("email")}
        />
      </Field>

      <Field
        id={fieldId("company")}
        label="Company / lender name"
        required
        error={errors.company}
      >
        <input
          id={fieldId("company")}
          name="company"
          className="form-input"
          type="text"
          autoComplete="organization"
          required
          maxLength={160}
          value={values.company}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? errorId(fieldId("company")) : undefined}
          disabled={submitting}
          onChange={(event) => update("company", event.target.value)}
          onBlur={() => showFieldError("company")}
        />
      </Field>

      <Field
        id={fieldId("nmlsId")}
        label="NMLS company ID"
        error={errors.nmlsId}
        hint="Optional"
      >
        <input
          id={fieldId("nmlsId")}
          name="nmlsId"
          className="form-input"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={12}
          value={values.nmlsId}
          aria-invalid={Boolean(errors.nmlsId)}
          aria-describedby={errors.nmlsId ? errorId(fieldId("nmlsId")) : undefined}
          disabled={submitting}
          onChange={(event) => update("nmlsId", event.target.value)}
          onBlur={() => showFieldError("nmlsId")}
        />
      </Field>

      <Field id={fieldId("role")} label="Role" required error={errors.role}>
        <select
          id={fieldId("role")}
          name="role"
          className="form-select"
          required
          value={values.role}
          aria-invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? errorId(fieldId("role")) : undefined}
          disabled={submitting}
          onChange={(event) => update("role", event.target.value)}
          onBlur={() => showFieldError("role")}
        >
          <option value="">Select a role</option>
          {ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={fieldId("monthlyVolume")}
        label="Monthly loan volume"
        required
        error={errors.monthlyVolume}
      >
        <select
          id={fieldId("monthlyVolume")}
          name="monthlyVolume"
          className="form-select"
          required
          value={values.monthlyVolume}
          aria-invalid={Boolean(errors.monthlyVolume)}
          aria-describedby={errors.monthlyVolume ? errorId(fieldId("monthlyVolume")) : undefined}
          disabled={submitting}
          onChange={(event) => update("monthlyVolume", event.target.value)}
          onBlur={() => showFieldError("monthlyVolume")}
        >
          <option value="">Select a range</option>
          {MONTHLY_VOLUMES.map((volume) => (
            <option key={volume} value={volume}>
              {volume}
            </option>
          ))}
        </select>
      </Field>

      <fieldset
        className="form-fieldset"
        id={fieldId("channels")}
        tabIndex={-1}
        aria-invalid={Boolean(errors.channels)}
        aria-describedby={errors.channels ? errorId(fieldId("channels")) : undefined}
      >
        <legend className="form-label form-label--required">Channels</legend>
        <div className="form-checkboxes">
          {CHANNELS.map((channel) => (
            <label key={channel} className="form-checkbox">
              <input
                type="checkbox"
                name="channels"
                value={channel}
                checked={values.channels.includes(channel)}
                disabled={submitting}
                onChange={() => toggleChannel(channel)}
                onBlur={() => showFieldError("channels")}
              />
              {channel}
            </label>
          ))}
        </div>
        {errors.channels ? (
          <p className="form-error" id={errorId(fieldId("channels"))}>
            {errors.channels}
          </p>
        ) : null}
      </fieldset>

      <Field
        id={fieldId("pricingStack")}
        label="Current pricing engine and/or LOS"
        error={errors.pricingStack}
        hint="Optional"
      >
        <input
          id={fieldId("pricingStack")}
          name="pricingStack"
          className="form-input"
          type="text"
          autoComplete="off"
          maxLength={200}
          value={values.pricingStack}
          aria-invalid={Boolean(errors.pricingStack)}
          aria-describedby={errors.pricingStack ? errorId(fieldId("pricingStack")) : undefined}
          disabled={submitting}
          onChange={(event) => update("pricingStack", event.target.value)}
          onBlur={() => showFieldError("pricingStack")}
        />
      </Field>

      <Field
        id={fieldId("message")}
        label="What would you like to discuss?"
        required
        error={errors.message}
      >
        <textarea
          id={fieldId("message")}
          name="message"
          className="form-textarea"
          rows={4}
          required
          maxLength={1500}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId(fieldId("message")) : undefined}
          disabled={submitting}
          onChange={(event) => update("message", event.target.value)}
          onBlur={() => showFieldError("message")}
        />
      </Field>

      {formError ? (
        <p className="form-status form-status--error" role="alert">
          {formError}
        </p>
      ) : null}

      <div>
        <button className="btn btn--primary" type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Request a demo"}
        </button>
        <p className="contact-disclaimer">
          We use the details you enter here only to respond to your request and send you a
          confirmation, we do not sell or share them, and we keep them for about 24 months; please
          do not include borrower or other sensitive personal information. See our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p className="contact-disclaimer">
          Please don&apos;t include borrower SSNs, loan numbers, or other consumer loan data in
          your message.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="form-field">
      <label htmlFor={id} className={required ? "form-label form-label--required" : "form-label"}>
        {label}
        {hint ? <span className="form-label__optional"> {hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p className="form-error" id={errorId(id)}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function errorId(id: string) {
  return `${id}-error`;
}

function isSuccess(payload: unknown): boolean {
  return isRecord(payload) && payload.ok === true;
}

function readError(payload: unknown): string | null {
  if (!isRecord(payload) || typeof payload.error !== "string") return null;
  const error = payload.error.trim();
  if (!error || error.length > 300) return null;
  return error;
}

function readFieldErrors(payload: unknown): FieldErrors {
  if (!isRecord(payload) || !isRecord(payload.fields)) return {};
  const errors: FieldErrors = {};
  for (const field of USER_FIELDS) {
    const message = payload.fields[field];
    if (typeof message === "string" && message.trim() && message.length <= 300) {
      errors[field] = message;
    }
  }
  return errors;
}

function isUserField(key: keyof ContactFormValues): key is UserField {
  return (USER_FIELDS as readonly string[]).includes(key);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
