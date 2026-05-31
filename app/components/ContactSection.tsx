"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import FloatingBubbles from "./FloatingBubbles";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<FormState>;

const initialForm: FormState = {
  name: "",
  email: "",
  message: "",
};

function validateForm(form: FormState) {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!emailPattern.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (form.message.trim().length < 12) {
    errors.message = "Message should be at least 12 characters.";
  }

  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function updateField(
    field: keyof FormState,
    value: FormState[keyof FormState],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setForm(initialForm);
    setIsSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-zinc-50 py-20 transition-colors sm:py-24 dark:bg-zinc-950"
    >
      <FloatingBubbles count={8} theme="contact" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
        <div className="reveal-up">
          <p className="text-sm font-semibold uppercase tracking-normal text-blue-700 dark:text-cyan-200">
            Contact
          </p>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-normal text-zinc-950 sm:text-5xl dark:text-white">
            Have a brand, site, or product idea that needs sharper execution?
          </h2>
          <p className="mt-5 max-w-lg text-base leading-8 text-zinc-600 dark:text-zinc-300">
            Send a short note and Weboin can turn it into a clearer brief,
            stronger interface direction, and a build plan that respects speed.
          </p>
        </div>

        <form
          className="reveal-up rounded-lg border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-950/5 transition-colors sm:p-6 dark:border-white/10 dark:bg-zinc-900 dark:shadow-none"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                Name
              </span>
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100 dark:border-white/15 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
                placeholder="Your name"
                type="text"
              />
              {errors.name ? (
                <span className="mt-2 block text-sm text-red-600 dark:text-red-300">
                  {errors.name}
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                Email
              </span>
              <input
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100 dark:border-white/15 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
                placeholder="you@example.com"
                type="email"
              />
              {errors.email ? (
                <span className="mt-2 block text-sm text-red-600 dark:text-red-300">
                  {errors.email}
                </span>
              ) : null}
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
              Message
            </span>
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              className="mt-2 min-h-36 w-full resize-y rounded-lg border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-4 focus:ring-blue-100 dark:border-white/15 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
              placeholder="Tell us what you want to design, improve, or launch."
            />
            {errors.message ? (
              <span className="mt-2 block text-sm text-red-600 dark:text-red-300">
                {errors.message}
              </span>
            ) : null}
          </label>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-cyan-300 dark:text-zinc-950 dark:hover:bg-cyan-200"
            >
              Submit Inquiry
            </button>
            <p
              aria-live="polite"
              className="min-h-6 text-sm font-medium text-emerald-700 dark:text-emerald-300"
            >
              {isSubmitted
                ? "Thanks. Your inquiry is ready for the next step."
                : ""}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
