import { useState } from "react";
import { Briefcase, Check, Copy, FolderGit2, Mail, Send } from "lucide-react";
import { profile } from "../../data/profile.js";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard.js";
import { Button } from "../ui/Button.jsx";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || "";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
  _honeypot: "",
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter your name (2 to 80 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = "Please enter a message (10 to 2000 characters).";
  }
  return errors;
}

export function Contact() {
  const { copied, copy } = useCopyToClipboard(2000);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const hasValidEmail =
    Boolean(profile.email) && !profile.email.toUpperCase().includes("TODO");
  const hasLinkedIn =
    Boolean(profile.links?.linkedin) &&
    !profile.links.linkedin.toUpperCase().includes("TODO");
  const hasGitHub =
    Boolean(profile.links?.github) &&
    !profile.links.github.toUpperCase().includes("TODO");

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) return;

    if (form._honeypot.trim()) {
      setStatus("success");
      setStatusMessage("Thanks for reaching out. Your message has been sent.");
      setForm(INITIAL_FORM);
      return;
    }

    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("Sending message...");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _honeypot: "",
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setStatusMessage("Message sent successfully. Thank you for reaching out.");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus("error");
      setStatusMessage(
        hasValidEmail
          ? `Could not send message right now. Please email ${profile.email} directly.`
          : "Could not send message right now. Please try again later."
      );
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Get in Touch">
      <Reveal>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card className={FORM_ENDPOINT ? "lg:col-span-5" : "lg:col-span-12"}>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Open to conversations around Principal Data Science roles,
              hospitality AI, multi-agent systems, and applied Generative AI
              collaborations.
            </p>

            {hasValidEmail && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="font-mono text-xs text-slate-500 uppercase dark:text-slate-400">
                  Email
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-slate-900 break-all dark:text-white">
                  {profile.email}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  <Button
                    variant="secondary"
                    icon={copied ? Check : Copy}
                    onClick={() => copy(profile.email)}
                    className="min-h-10 px-3 py-2 text-xs"
                  >
                    {copied ? "Copied" : "Copy email"}
                  </Button>

                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:bg-accent-500 dark:text-slate-950 dark:hover:bg-accent-400"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Send email
                  </a>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              {hasLinkedIn && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/80"
                >
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              )}

              {hasGitHub && (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/80"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          </Card>

          {FORM_ENDPOINT && (
            <Card className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="_honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form._honeypot}
                    onChange={handleFieldChange("_honeypot")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleFieldChange("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleFieldChange("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleFieldChange("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    placeholder="Share role details, project context, or how we can collaborate..."
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    icon={Send}
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </Button>

                  <p
                    aria-live="polite"
                    className="text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    {statusMessage}
                  </p>
                </div>
              </form>
            </Card>
          )}
        </div>
      </Reveal>
    </Section>
  );
}