"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { TiTick } from "react-icons/ti";

const inputClassName =
  "h-12 w-full rounded-lg border border-white/10 bg-white px-4 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-300";

export default function ContactForm() {
  const [showToast, setShowToast] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    setShowToast(true);
    timeoutRef.current = window.setTimeout(() => {
      setShowToast(false);
      timeoutRef.current = null;
    }, 3000);
  }

  return (
    <>
      <form
        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        onSubmit={handleSubmit}
      >
        <label className="sr-only" htmlFor="firstName">
          First name
        </label>
        <input
          className={inputClassName}
          id="firstName"
          name="firstName"
          placeholder="First name"
          autoComplete="given-name"
          required
        />

        <label className="sr-only" htmlFor="lastName">
          Last name
        </label>
        <input
          className={inputClassName}
          id="lastName"
          name="lastName"
          placeholder="Last name"
          autoComplete="family-name"
          required
        />

        <label className="sr-only" htmlFor="email">
          Work email
        </label>
        <input
          className={`${inputClassName} sm:col-span-2`}
          id="email"
          name="email"
          type="email"
          placeholder="Work email"
          autoComplete="email"
          required
        />

        <label className="sr-only" htmlFor="company">
          Company
        </label>
        <input
          className={inputClassName}
          id="company"
          name="company"
          placeholder="Company (optional)"
          autoComplete="organization"
        />

        <label className="sr-only" htmlFor="jobTitle">
          Job title
        </label>
        <input
          className={inputClassName}
          id="jobTitle"
          name="jobTitle"
          placeholder="Job title (optional)"
          autoComplete="organization-title"
        />

        <label className="sr-only" htmlFor="phone">
          Phone
        </label>
        <input
          className={inputClassName}
          id="phone"
          name="phone"
          type="tel"
          placeholder="Phone (optional)"
          autoComplete="tel"
        />

        <label className="sr-only" htmlFor="country">
          Country
        </label>
        <input
          className={inputClassName}
          id="country"
          name="country"
          placeholder="Country (optional)"
          autoComplete="country-name"
        />

        <label className="sr-only" htmlFor="message">
          What can I help you with?
        </label>
        <textarea
          className="min-h-28 w-full resize-y rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-300 sm:col-span-2"
          id="message"
          name="message"
          placeholder="What can I help you with?"
          required
        />

        <button
          className="mt-4 w-fit rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-cyan-950 transition hover:bg-cyan-900 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
          type="submit"
        >
          Submit form
        </button>
      </form>

      {showToast && (
        <div
          className="fixed left-4 right-4 top-32 z-[60] max-w-sm rounded-lg border border-green-800 bg-green-50 px-4 py-3 text-sm text-green-950 shadow-xl sm:left-auto sm:right-8 sm:px-5 sm:py-4"
          role="status"
          aria-live="polite"
        >
          <TiTick className="inline-block mr-2 text-2xl" />
          Form submission successful!
        </div>
      )}
    </>
  );
}
