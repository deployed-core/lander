"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import { interests, sizes, validateEnquiry } from "@/data/healthcare";
import {
  Check, TrendingUp, ChartNoAxesCombined, Heart, RefreshCw, ClipboardList,
  Activity, Users, Sparkles, CircleCheck, ChevronDown, X,
} from "lucide-react";
import s from "./consultation.module.css";

const icons = [TrendingUp, ChartNoAxesCombined, Heart, RefreshCw, ClipboardList, Activity, Users, Sparkles];

export default function ConsultationForm({ countries }: {
  countries: { code: CountryCode; name: string; dial: string }[];
}) {
  const requestId = useRef<string>();
  const confirmation = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const [country, setCountry] = useState<CountryCode>("IN");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<string>();

  useEffect(() => {
    if (state === "sent") confirmation.current?.showModal();
  }, [state]);

  function dismissConfirmation() {
    submitButton.current?.form?.reset();
    requestId.current = undefined;
    setCountry("IN");
    setCount(0);
    setState("idle");
    submitButton.current?.focus({ preventScroll: true });
  }

  function feedback(field: string) {
    if (invalid !== field) return null;
    return <span role="alert" className={s.error}>{error}</span>;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = { ...Object.fromEntries(data), interests: data.getAll("interests") };
    const result = validateEnquiry(body);
    if (!result.enquiry) {
      setInvalid(result.field);
      setError(result.error);
      form.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
      return;
    }

    setInvalid(undefined);
    setError("");
    setState("sending");
    try {
      requestId.current ??= window.crypto.randomUUID?.();
      const response = await fetch("/api/healthcare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, requestId: requestId.current }),
      });
      const reply = await response.json();
      if (!response.ok || !reply.success) {
        setError(reply.error || "Please try again or email contact@deployed.md.");
        setState("idle");
        return;
      }
      setState("sent");
    } catch {
      setError("We couldn’t send your enquiry. Please try again or email contact@deployed.md.");
      setState("idle");
    }
  }

  const sending = state === "sending";
  return (
    <form className={s.form} onSubmit={submit} noValidate method="post"
      onChange={(event) => {
        requestId.current = undefined;
        const name = (event.target as HTMLInputElement).name;
        if (name === "interests") {
          setCount(event.currentTarget.querySelectorAll('input:checked').length);
        }
        if (name === invalid || (name === "country" && invalid === "phone")) {
          setInvalid(undefined);
          setError("");
        }
      }}>
      <fieldset disabled={sending}>
        <legend>What would you like to achieve with AI?</legend>
        <div className={s.hint}>
          Select all that interest you.
          <span aria-live="polite">{count > 0 && `${count} selected`}</span>
        </div>
        {feedback("interests")}
        <div className={s.goals}>
          {interests.map((goal, index) => {
            const Icon = icons[index];
            return (
              <label key={goal} className={s.choice}>
                <input type="checkbox" name="interests" value={goal} />
                <Icon aria-hidden="true" size={22} strokeWidth={1.65} />
                <span className={s.tick}><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                {goal}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset disabled={sending}>
        <legend>Tell us a little about yourself.</legend>
        <div className={s.fields}>
          <label>Full name
            <input name="name" autoComplete="name" placeholder="Enter your name" maxLength={100} required />
            {feedback("name")}
          </label>
          <div className={s.row}>
            <label>Clinic / Organisation
              <input name="organisation" autoComplete="organization" placeholder="Enter organisation name" maxLength={160} required />
              {feedback("organisation")}
            </label>
            <label>Organisation size
              <span className={s.sizeSelect}>
                <select name="size" required defaultValue="">
                  <option value="" disabled>Select size</option>
                  {sizes.map((size) => <option key={size} value={size}>{size} employees</option>)}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
              {feedback("size")}
            </label>
          </div>
          <div>
            <label htmlFor="phone">Phone number</label>
            <div className={s.phone}>
              <div className={s.dial}>
                <span aria-hidden="true">{country} +{getCountryCallingCode(country)} <ChevronDown size={14} /></span>
                <select name="country" aria-label="Country calling code" value={country}
                  onChange={(e) => setCountry(e.target.value as CountryCode)}>
                  {countries.map(({ code, name, dial }) => (
                    <option key={code} value={code}>{name} (+{dial})</option>
                  ))}
                </select>
              </div>
              <input type="tel" id="phone" name="phone" autoComplete="tel-national" placeholder="Phone number" maxLength={30} required />
            </div>
            {feedback("phone")}
          </div>
          <label>Email address
            <input type="email" name="email" autoComplete="email" placeholder="Enter your email" maxLength={254} required />
            {feedback("email")}
          </label>
          {error && !invalid && <div role="alert" className={s.error}>{error}</div>}
          <button ref={submitButton} className={s.button} type="submit" disabled={sending}>
            {sending ? "Sending…" : (
              <>
                Discover My AI Opportunities
                <img src="/assets/icon-arrow-white.png" alt="" width={13} height={12} />
              </>
            )}
          </button>
        </div>
        <div className={s.consent}>
          <p>No commitment required. Our team will reach out to discuss opportunities relevant to your organisation.</p>
          <p>By submitting, you agree to be contacted regarding your enquiry. <a href="https://www.deployed.md/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></p>
        </div>
      </fieldset>
      <dialog
        ref={confirmation}
        className={s.success}
        aria-labelledby="confirmation-title"
        aria-describedby="confirmation-message"
        onClose={dismissConfirmation}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div>
          <button type="button" className={s.close} aria-label="Close confirmation"
            onClick={() => confirmation.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
          <CircleCheck size={44} strokeWidth={1.5} aria-hidden="true" />
          <h3 id="confirmation-title">Thank you for getting in touch.</h3>
          <p id="confirmation-message">Our team will reach out to discuss AI opportunities for your organisation.</p>
          <button type="button" className={s.button} onClick={() => confirmation.current?.close()}>
            Done
          </button>
        </div>
      </dialog>
    </form>
  );
}
