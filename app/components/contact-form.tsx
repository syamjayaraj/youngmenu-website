"use client";

import { useActionState } from "react";
import { submitContact, type ContactFormState } from "@/app/actions/submit-contact";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div className="form-sent" role="status" aria-live="polite">
        <h2>Thank you.</h2>
        <p>We have your message and will be in touch shortly.</p>
      </div>
    );
  }

  const fieldErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const field = (name: string) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": Boolean(fieldErrors[name]) || undefined,
    "aria-describedby": fieldErrors[name] ? `cf-${name}-error` : undefined,
  });
  const error = (name: string) =>
    fieldErrors[name] ? (
      <p className="form-error" id={`cf-${name}-error`}>
        {fieldErrors[name]}
      </p>
    ) : null;

  return (
    <form className="form" action={formAction} noValidate>
      {/* Left empty by people, filled in by bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div>
        <label htmlFor="cf-name">Name</label>
        <input {...field("name")} type="text" autoComplete="name" required />
        {error("name")}
      </div>
      <div className="form-pair">
        <div>
          <label htmlFor="cf-email">Email</label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            required
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="cf-phone">Phone (optional)</label>
          <input {...field("phone")} type="tel" autoComplete="tel" />
          {error("phone")}
        </div>
      </div>
      <div>
        <label htmlFor="cf-message">Message (optional)</label>
        <textarea
          {...field("message")}
          rows={5}
          maxLength={2000}
          placeholder="Your restaurant, cafe or bakery, and what you need"
        />
        {error("message")}
      </div>
      {state.status === "error" && !state.fieldErrors ? (
        <p className="form-error" role="alert">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="button" disabled={isPending}>
        {isPending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
