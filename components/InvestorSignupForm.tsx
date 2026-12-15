"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { RATE_LIMIT_MESSAGE, SEND_FAILURE_MESSAGE, VALIDATION_MESSAGE } from "@/lib/contact";
import {
  ACTIVE_SELLERS,
  BUY_CHANNELS,
  INVESTOR_FIELDS,
  INVESTOR_LIMITS,
  INVESTOR_TYPES,
  PRODUCTS,
  RATE_SHEET_METHODS,
  emptyInvestorForm,
  validateInvestorForm,
  type InvestorErrors,
  type InvestorField,
  type InvestorFormValues,
} from "@/lib/investor-signup";

export function InvestorSignupForm() {
  const formId = useId();
  const [values, setValues] = useState<InvestorFormValues>(emptyInvestorForm);
  const [errors, setErrors] = useState<InvestorErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [doneCompany, setDoneCompany] = useState<string | null>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (doneCompany) doneHeading.current?.focus();
  }, [doneCompany]);

  const id = (field: InvestorField | "companyWebsite") => `${formId}-${field}`;

  function update<K extends keyof InvestorFormValues>(key: K, value: InvestorFormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted || errors[key as InvestorField]) {
      const validated = validateInvestorForm(next);
      setErrors((current) => ({ ...current, [key]: validated[key as InvestorField] }));
    }
  }

  function toggle(key: "products" | "channels", item: string) {
    const list = values[key];
    update(key, list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitted(true);
    setFormError(null);
    const nextErrors = validateInvestorForm(values);
    setErrors(nextErrors);
    const first = INVESTOR_FIELDS.find((field) => nextErrors[field]);
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/investor-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify(values),
      });
      const payload: unknown = await response.json().catch(() => null);
      const record = typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};

      if (response.status === 400) {
        const fields: InvestorErrors = {};
        if (typeof record.fields === "object" && record.fields !== null) {
          for (const field of INVESTOR_FIELDS) {
            const message = (record.fields as Record<string, unknown>)[field];
            if (typeof message === "string" && message.length <= 300) fields[field] = message;
          }
        }
        setErrors(fields);
        if (Object.keys(fields).length === 0) setFormError(VALIDATION_MESSAGE);
        const firstBad = INVESTOR_FIELDS.find((field) => fields[field]);
        if (firstBad) document.getElementById(id(firstBad))?.focus();
        return;
      }
      if (response.status === 429) {
        setFormError(RATE_LIMIT_MESSAGE);
        return;
      }
      if (!response.ok || record.ok !== true) {
        setFormError(SEND_FAILURE_MESSAGE);
        return;
      }
      setDoneCompany(values.company.trim());
    } catch {
      setFormError(SEND_FAILURE_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  }

  if (doneCompany) {
    return (
      <div className="inv-done" role="status">
        <div className="inv-done__check" aria-hidden="true" />
        <h3 ref={doneHeading} tabIndex={-1}>
          Thanks. {doneCompany} is on the list.
        </h3>
        <p>We just sent you a thank-you email with a copy of your details. Here is what happens next:</p>
        <ol>
          <li>We reply within one business day to set a short call.</li>
          <li>You send your guides, matrices, lock policy and a current rate sheet.</li>
          <li>We build your setup, and you review it against your own sheet.</li>
          <li>You choose your sellers and go live.</li>
        </ol>
      </div>
    );
  }

  const textInput = (
    field: "company" | "fullName" | "title" | "email" | "phone",
    label: string,
    opts: { type?: string; autoComplete: string; required?: boolean; placeholder?: string; full?: boolean },
  ) => (
    <Field id={id(field)} label={label} required={opts.required} error={errors[field]} full={opts.full}>
      <input
        id={id(field)}
        name={field}
        className="form-input"
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        maxLength={INVESTOR_LIMITS[field]}
        required={opts.required}
        value={values[field]}
        aria-invalid={Boolean(errors[field])}
        aria-describedby={errors[field] ? `${id(field)}-error` : undefined}
        disabled={submitting}
        onChange={(event) => update(field, event.target.value)}
      />
    </Field>
  );

  const select = (
    field: "investorType" | "activeSellers" | "rateSheetMethod",
    label: string,
    options: readonly string[],
    placeholder: string | null,
    full?: boolean,
  ) => (
    <Field id={id(field)} label={label} required error={errors[field]} full={full}>
      <select
        id={id(field)}
        name={field}
        className="form-select"
        required
        value={values[field]}
        aria-invalid={Boolean(errors[field])}
        aria-describedby={errors[field] ? `${id(field)}-error` : undefined}
        disabled={submitting}
        onChange={(event) => update(field, event.target.value)}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );

  const chips = (field: "products" | "channels", legend: string, options: readonly string[]) => (
    <fieldset
      className="inv-chips inv-full"
      id={id(field)}
      tabIndex={-1}
      aria-invalid={Boolean(errors[field])}
      aria-describedby={errors[field] ? `${id(field)}-error` : undefined}
    >
      <legend className="form-label form-label--required">{legend}</legend>
      <div className="inv-chips__row">
        {options.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              name={field}
              value={option}
              checked={values[field].includes(option)}
              disabled={submitting}
              onChange={() => toggle(field, option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {errors[field] ? (
        <p className="form-error" id={`${id(field)}-error`}>
          {errors[field]}
        </p>
      ) : null}
    </fieldset>
  );

  return (
    <form className="inv-form" onSubmit={onSubmit} noValidate aria-busy={submitting}>
      <h3>Investor sign up</h3>
      <p className="inv-form__sub">Takes about 5 minutes.</p>

      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor={id("companyWebsite")}>Company website</label>
        <input
          id={id("companyWebsite")}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => update("companyWebsite", event.target.value)}
        />
      </div>

      <div className="inv-form__grid">
        {textInput("company", "Company name", { autoComplete: "organization", required: true, full: true })}
        {select("investorType", "Investor type", INVESTOR_TYPES, "Choose one")}
        {select("activeSellers", "Active sellers today", ACTIVE_SELLERS, "Choose a range")}
        {chips("products", "Products you buy", PRODUCTS)}
        {chips("channels", "How you buy", BUY_CHANNELS)}
        {textInput("fullName", "Your name", { autoComplete: "name", required: true })}
        {textInput("title", "Title", { autoComplete: "organization-title", placeholder: "e.g. VP, Correspondent Lending" })}
        {textInput("email", "Work email", { type: "email", autoComplete: "email", required: true })}
        {textInput("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {select("rateSheetMethod", "How you send rate sheets today", RATE_SHEET_METHODS, null, true)}

        <Field id={id("invite")} label="Sellers to invite" error={errors.invite} full hint="Optional">
          <textarea
            id={id("invite")}
            name="invite"
            className="form-textarea"
            rows={3}
            maxLength={INVESTOR_LIMITS.invite}
            placeholder="Company names or contact emails, one per line"
            value={values.invite}
            aria-invalid={Boolean(errors.invite)}
            disabled={submitting}
            onChange={(event) => update("invite", event.target.value)}
          />
          <p className="inv-form__hint">We will let them know you are on Ratesboard.</p>
        </Field>

        <div className="inv-full">
          <label className="inv-agree">
            <input
              id={id("consent")}
              type="checkbox"
              checked={values.consent}
              disabled={submitting}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
              onChange={(event) => update("consent", event.target.checked)}
            />
            <span>
              I can represent this company&apos;s correspondent program, and Ratesboard may contact me about
              joining.
            </span>
          </label>
          {errors.consent ? (
            <p className="form-error" id={`${id("consent")}-error`}>
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      {formError ? (
        <p className="form-status form-status--error" role="alert">
          {formError}
        </p>
      ) : null}

      <button className="btn btn--primary inv-form__submit" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Join Ratesboard as an investor"}
      </button>
      <p className="inv-form__fine">
        Free to join. No contract to sign today. See our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  full,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={full ? "form-field inv-full" : "form-field"}>
      <label htmlFor={id} className={required ? "form-label form-label--required" : "form-label"}>
        {label}
        {hint ? <span className="form-label__optional"> {hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p className="form-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
