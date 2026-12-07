"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type FormMode = "quote" | "contact";
type Result = { ok: boolean; message: string } | null;

export function ContactForms() {
  const [mode, setMode] = useState<FormMode>("quote");
  const [result, setResult] = useState<Result>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setResult(null);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: mode }),
      });
      const body = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(body.message || "We couldn’t send your request. Please try again.");
      setResult({ ok: true, message: body.message || "Thank you. Your request has been received." });
      form.reset();
    } catch (error) {
      setResult({
        ok: false,
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-panel" id="quote">
      <div className="form-tabs" role="tablist" aria-label="Contact request type">
        <button type="button" className={mode === "quote" ? "active" : ""} onClick={() => { setMode("quote"); setResult(null); }} role="tab" aria-selected={mode === "quote"}>Request a quote</button>
        <button type="button" className={mode === "contact" ? "active" : ""} onClick={() => { setMode("contact"); setResult(null); }} role="tab" aria-selected={mode === "contact"}>General enquiry</button>
      </div>
      <form className="inquiry-form" onSubmit={submit}>
        <div className="form-row">
          <label>Full name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" /></label>
        </div>
        <div className="form-row">
          <label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+1 000 000 0000" /></label>
          <label>Company name <span>(optional)</span><input name="company" autoComplete="organization" maxLength={120} placeholder="Company" /></label>
        </div>
        {mode === "quote" && <>
          <div className="form-row">
            <label>Pickup location<input name="pickup" required maxLength={180} placeholder="Town, region or postcode" /></label>
            <label>Delivery destination<input name="destination" required maxLength={180} placeholder="Town, region or postcode" /></label>
          </div>
          <div className="form-row">
            <label>Service required
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Road freight</option><option>Container transport</option>
                <option>Long-haul delivery</option><option>Project cargo</option><option>Other / not sure</option>
              </select>
            </label>
            <label>Preferred date <span>(optional)</span><input name="date" type="date" /></label>
          </div>
          <label>Cargo description<textarea name="cargo" required maxLength={2000} rows={3} placeholder="What are you looking to transport?" /></label>
        </>}
        <label>{mode === "quote" ? "Additional requirements" : "How can we help?"}
          <textarea name="message" required maxLength={3000} rows={3} placeholder={mode === "quote" ? "Anything else we should know about your shipment?" : "Tell us a little about your enquiry"} />
        </label>
        <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="form-submit-row">
          <p>By submitting, you agree to be contacted about your request.</p>
          <button type="submit" className="button button-dark" disabled={submitting}>
            {submitting ? "Sending…" : "Send request"} <ArrowRight size={16} />
          </button>
        </div>
        {result && (
          <p className={`form-result${result.ok ? " success" : " error"}`} role="status">
            {result.ok && <CheckCircle2 size={17} />} {result.message}
          </p>
        )}
      </form>
    </div>
  );
}
