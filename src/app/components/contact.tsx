"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "../content/projects";
import { Reveal } from "./reveal";

const SERVICES = [
  { value: "Web & App Development", hint: "A new product, a rebuild or a feature" },
  { value: "IT Infrastructure & Technical Support", hint: "Servers, deployment, keeping things running" },
  { value: "Training & Mentorship", hint: "For a developer or a team" },
  { value: "Other", hint: "Tell me in the last step" },
] as const;

type Service = (typeof SERVICES)[number]["value"];
type Step = 1 | 2 | 3;
type Status = "idle" | "sending" | "sent";

const STEP_TITLES: Record<Step, string> = {
  1: "What do you need?",
  2: "When can we talk?",
  3: "How do I reach you?",
};

function todayISO() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[13.5px] font-medium">
        {label}
        {optional ? <span className="text-[12.5px] font-normal text-muted">Optional</span> : null}
      </label>
      {children}
    </div>
  );
}

function ContactForm() {
  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState<Service | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);

  // Move focus to the step heading so keyboard and screen reader users follow along.
  useEffect(() => {
    if (previousStep.current !== step || status === "sent") {
      headingRef.current?.focus();
    }
    previousStep.current = step;
  }, [step, status]);

  const canContinue = step === 1 ? service !== null : step === 2 ? Boolean(date && time) : true;

  const reset = () => {
    setStep(1);
    setService(null);
    setDate("");
    setTime("");
    setName("");
    setEmail("");
    setPhone("");
    setDetails("");
    setError(null);
    setStatus("idle");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step !== 3) {
      if (canContinue) setStep((s) => (s + 1) as Step);
      return;
    }
    if (status === "sending") return;
    if (!service || !date || !time || !name.trim() || !email.trim()) {
      setError("Please add your name and email so I can reply.");
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: service,
          date,
          time,
          name,
          email,
          phone,
          extraInfo: details,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || "The message could not be sent.");
      }
      setStatus("sent");
    } catch (err) {
      setError(
        `${err instanceof Error ? err.message : "Something went wrong."} You can also email ${CONTACT.email}.`,
      );
      setStatus("idle");
    }
  };

  const motionProps = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
  };

  if (status === "sent") {
    return (
      <div className="rounded-[20px] bg-well p-6 md:p-8" role="status">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-success-tint text-success">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M5 10.5l3.2 3L15 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-[22px] font-semibold tracking-[-0.025em] scroll-mt-3">
          Request sent.
        </h3>
        <p className="mt-2 max-w-[40ch] text-[15px] text-ink-2">
          Thanks. I&apos;ll reply by email to confirm the time or suggest another one.
        </p>
        <button type="button" onClick={reset} className="btn btn-quiet mt-6">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate={step === 1} className="min-w-0 rounded-[20px] bg-well p-5 sm:p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[13px] tabular-nums text-muted">Step {step} of 3</p>
        <div className="flex gap-1.5" aria-hidden>
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-1 w-8 rounded-full transition-colors duration-300 ${n <= step ? "bg-ink" : "bg-line-strong"}`}
            />
          ))}
        </div>
      </div>

      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 text-[22px] font-semibold tracking-[-0.025em] scroll-mt-3"
      >
        {STEP_TITLES[step]}
      </h3>

      <div className="mt-6 min-h-[296px]">
        <AnimatePresence initial={false}>
          <motion.div key={step} className="contact-step" {...motionProps}>
            {step === 1 ? (
              <fieldset>
                <legend className="sr-only">Service</legend>
                <div className="grid gap-2">
                  {SERVICES.map((option) => {
                    const checked = service === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-center gap-3.5 rounded-[12px] bg-sheet px-4 py-3.5 transition-shadow duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                          checked ? "shadow-[inset_0_0_0_1.5px_var(--color-ink)]" : "shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={option.value}
                          checked={checked}
                          onChange={() => setService(option.value)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden
                          className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full ${
                            checked ? "bg-ink" : "shadow-[inset_0_0_0_1.5px_var(--color-line-strong)]"
                          }`}
                        >
                          {checked ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                        </span>
                        <span>
                          <span className="block text-[15px] font-medium">{option.value}</span>
                          <span className="block text-[13.5px] text-muted">{option.hint}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="contact-date" label="Preferred date">
                  <input
                    id="contact-date"
                    type="date"
                    min={todayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="field"
                    required
                  />
                </Field>
                <Field id="contact-time" label="Preferred time">
                  <input
                    id="contact-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="field"
                    required
                  />
                </Field>
                <p className="text-[13.5px] text-muted sm:col-span-2">
                  Times are read as your local time. I&apos;m on {CONTACT.timezone} and will confirm by
                  email.
                </p>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="contact-name" label="Name">
                  <input
                    id="contact-name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="field"
                    required
                  />
                </Field>
                <Field id="contact-email" label="Email">
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field"
                    required
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="contact-phone" label="Phone" optional>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="contact-details" label="About the project" optional>
                    <textarea
                      id="contact-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="What you're building, a rough timeline, links"
                      className="field resize-y"
                    />
                  </Field>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-[10px] bg-danger-tint px-3.5 py-2.5 text-[14px] text-danger">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        {step > 1 ? (
          <button type="button" onClick={() => setStep((s) => (s - 1) as Step)} className="btn btn-quiet">
            Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={!canContinue || status === "sending"} className="btn btn-primary min-w-[132px]">
          {step < 3 ? "Continue" : status === "sending" ? (
            <>
              <svg viewBox="0 0 20 20" className="h-4 w-4 motion-safe:animate-spin" fill="none" aria-hidden>
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
                <path d="M17 10a7 7 0 0 0-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Sending
            </>
          ) : (
            "Send request"
          )}
        </button>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="sheet px-5 py-16 sm:px-8 md:px-12 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-5">
          <p className="t-label">Contact</p>
          <h2 id="contact-title" className="t-h2 mt-4 max-w-[12ch]">
            Let&apos;s build something <span className="mark">together</span>.
          </h2>
          <p className="t-lead mt-6 max-w-[40ch]">
            Pick what you need and a time that suits you. I&apos;ll reply by email to confirm. If you
            prefer, write to me directly.
          </p>

          <dl className="mt-10 border-t border-line">
            {[
              { term: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
              { term: "GitHub", value: "jeromeestebanofficial", href: CONTACT.github },
              { term: "LinkedIn", value: "jeromeestebanofficial", href: CONTACT.linkedin },
            ].map((row) => (
              <div key={row.term} className="flex items-baseline justify-between gap-4 border-b border-line py-1">
                <dt className="text-[14px] text-muted">{row.term}</dt>
                <dd className="min-w-0">
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="link-arrow min-h-11 text-[14.5px] [overflow-wrap:anywhere]"
                  >
                    {row.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.06}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
