"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/sections/section-heading";
import { SITE } from "@/lib/site";
import type { ContactFormValues } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Set in `.env` as NEXT_PUBLIC_API_BASE_URL (e.g. http://localhost:8000). */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/** Operation label used in log lines — message content is never logged. */
const CONTACT_OPERATION = "POST /api/contact";

if (!API_BASE_URL && process.env.NODE_ENV !== "production") {
  console.warn(
    `[CONTACT] NEXT_PUBLIC_API_BASE_URL is not set — ${CONTACT_OPERATION} cannot be sent.`,
  );
}

type FieldName = keyof ContactFormValues;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

/**
 * Client-side validation — mirrors the server checks so mistakes are
 * caught before any request is made.
 */
function validate(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 100) errors.name = "Name must be 100 characters or fewer.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  else if (email.length > 254) errors.email = "Email address is too long.";

  if (!subject) errors.subject = "Please enter a subject.";
  else if (subject.length < 3) errors.subject = "Subject must be at least 3 characters.";
  else if (subject.length > 150) errors.subject = "Subject must be 150 characters or fewer.";

  if (!message) errors.message = "Please enter your message.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message must be 2000 characters or fewer.";

  return errors;
}

const fieldClassName =
  "w-full rounded-lg border border-input bg-background/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20";

const labelClassName = "text-sm font-medium text-foreground";
const errorClassName = "mt-1.5 text-xs text-destructive";

type ContactMethod = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

const CONTACT_METHODS: ContactMethod[] = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { icon: MapPin, label: "Location", value: SITE.location },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
  { label: "GitHub", href: SITE.github, icon: GitHubIcon },
];

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  // Synchronous in-flight guard: React state updates are async, so a rapid
  // double-submit could slip past the `status` check. This ref flips
  // immediately and blocks every submit until the request settles.
  const inFlightRef = useRef(false);

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
      // Clear the field's error as soon as the user starts fixing it.
      setErrors((previous) => {
        if (!previous[field]) return previous;
        const next = { ...previous };
        delete next[field];
        return next;
      });
      if (status !== "submitting") {
        setStatus("idle");
        setFeedback("");
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Guard against duplicate submissions while one is in flight.
    // `status` covers re-renders; the ref blocks same-tick double fires.
    if (status === "submitting" || inFlightRef.current) return;
    console.log("[CONTACT] Form submitted");

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      console.error(
        "[CONTACT ERROR] Validation failed",
        Object.keys(validationErrors).join(", "),
      );
      setStatus("idle");
      setFeedback("");
      return;
    }
    console.log("[CONTACT] Validation passed");

    if (!API_BASE_URL) {
      console.error(
        `[CONTACT ERROR] ${CONTACT_OPERATION} not sent: NEXT_PUBLIC_API_BASE_URL is not configured.`,
      );
      setStatus("error");
      setFeedback(
        `The contact service is not configured yet. Please email me directly at ${SITE.email}.`
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");
    inFlightRef.current = true;

    const startedAt = performance.now();
    // Set when the server responds but rejects the request, so the catch
    // block can log the HTTP status without double-logging.
    let httpFailure = "";

    try {
      console.log(`[CONTACT] API request started (${CONTACT_OPERATION})`);
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      console.log(
        `[CONTACT] API response received status=${response.status} (${Math.round(
          performance.now() - startedAt
        )}ms)`
      );

      const data: unknown = await response.json().catch(() => null);
      const payload =
        data && typeof data === "object"
          ? (data as { success?: boolean; error?: string; notification?: string })
          : null;

      if (!response.ok || !payload?.success) {
        httpFailure = response.ok ? "API reported failure" : `HTTP ${response.status}`;
        throw new Error(payload?.error ?? "Something went wrong. Please try again.");
      }

      if (payload.notification === "failed") {
        // The message WAS saved — only the notification email failed.
        console.warn(
          "[CONTACT] Message saved, but the notification email could not be sent."
        );
      }

      console.log(
        `[CONTACT] ${CONTACT_OPERATION} succeeded (${Math.round(performance.now() - startedAt)}ms).`
      );
      setStatus("success");
      setFeedback("Thanks — your message has been sent. I'll get back to you soon.");
      setValues(EMPTY_VALUES);
      setErrors({});
    } catch (error) {
      const reason =
        httpFailure ||
        (error instanceof Error ? `${error.name}: ${error.message}` : "unknown error");
      console.error(
        `[CONTACT ERROR] API request failed after ${Math.round(
          performance.now() - startedAt
        )}ms — ${reason}.`
      );
      setStatus("error");
      if (error instanceof DOMException && error.name === "TimeoutError") {
        setFeedback("The request timed out. Please try again.");
      } else if (error instanceof TypeError) {
        setFeedback(`Couldn't reach the server. Please try again, or email me at ${SITE.email}.`);
      } else if (error instanceof Error && error.message) {
        setFeedback(error.message);
      } else {
        setFeedback("Something went wrong. Please try again.");
      }
    } finally {
      inFlightRef.current = false;
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's work together"
          description="Have a question, an opportunity or an idea? My inbox is always open — feel free to reach out."
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-14">
          {/* Contact details */}
          <div>
            <ul className="space-y-4">
              {CONTACT_METHODS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card"
                    >
                      <Icon className="size-4 text-primary" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                        {label}
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-foreground">
                        {value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                Connect
              </h3>
              <div className="mt-4 flex gap-3">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label="Email"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <Mail className="size-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="contact-name" className={labelClassName}>
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange("name")}
                  placeholder="Your full name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn(fieldClassName, "mt-2")}
                />
                {errors.name ? (
                  <p id="contact-name-error" role="alert" className={errorClassName}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-email" className={labelClassName}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange("email")}
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn(fieldClassName, "mt-2")}
                />
                {errors.email ? (
                  <p id="contact-email-error" role="alert" className={errorClassName}>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-subject" className={labelClassName}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange("subject")}
                  placeholder="What is this about?"
                  aria-invalid={errors.subject ? true : undefined}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className={cn(fieldClassName, "mt-2")}
                />
                {errors.subject ? (
                  <p id="contact-subject-error" role="alert" className={errorClassName}>
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className={labelClassName}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  value={values.message}
                  onChange={handleChange("message")}
                  placeholder="Tell me a little about your project, role or idea..."
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={cn(fieldClassName, "mt-2 resize-y")}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className={errorClassName}>
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg" disabled={isSubmitting} className="px-6">
                {isSubmitting ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <Send aria-hidden="true" />
                )}
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>

              {status === "success" ? (
                <p
                  role="status"
                  className="flex flex-1 items-start gap-2 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {feedback}
                </p>
              ) : null}

              {status === "error" ? (
                <p role="alert" className="flex flex-1 items-start gap-2 text-sm text-destructive">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {feedback}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
