"use client";
import React, { useState } from "react";
import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import { contactSchema, fieldErrors } from "@/lib/contactSchema";

const INPUT =
  "bg-theme-surface border border-theme-border placeholder-theme-muted text-theme-text text-sm rounded-xl block w-full p-3 min-h-[44px] focus:ring-2 focus:ring-theme-accent outline-none transition-all aria-[invalid=true]:border-red-500";
const LABEL = "text-theme-subtext block mb-2 text-sm font-bold uppercase tracking-wider";

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Jane Doe", autoComplete: "name" },
  { name: "email", label: "Your Email", type: "email", placeholder: "name@company.com", autoComplete: "email" },
  { name: "message", label: "Message", textarea: true, placeholder: "Tell me about the role or project..." },
];

// status: idle | sending | success | error
export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `website` is the honeypot: real visitors never see or fill it.
        body: JSON.stringify({ ...parsed.data, website: e.currentTarget.website.value }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
        return;
      }
      if (data.fields) setErrors(data.fields);
      setServerError(data.error || "Something went wrong. Please try again.");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
    setStatus("error");
  };

  if (status === "success") {
    return (
      <div className="text-center py-12" role="status">
        <div className="w-16 h-16 bg-theme-muted-bg/50 text-theme-subtext rounded-full flex items-center justify-center mx-auto mb-4">
          <ChatBubbleBottomCenterTextIcon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-theme-text mb-2">Message Sent!</h3>
        <p className="text-theme-muted text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 min-h-[44px] px-4 text-theme-subtext dark:text-theme-muted text-sm font-bold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      {FIELDS.map(({ name, label, textarea, ...props }) => {
        const Tag = textarea ? "textarea" : "input";
        const error = errors[name];
        return (
          <div key={name}>
            <label htmlFor={name} className={LABEL}>
              {label}
            </label>
            <Tag
              id={name}
              name={name}
              value={values[name]}
              onChange={handleChange}
              rows={textarea ? 4 : undefined}
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? `${name}-error` : undefined}
              className={`${INPUT} ${textarea ? "resize-none" : ""}`}
              {...props}
            />
            {error && (
              <p id={`${name}-error`} className="mt-1.5 text-xs text-red-500">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot, hidden from people and screen readers. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status === "error" && (
        <p role="alert" className="text-sm text-red-500">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="relative group overflow-hidden bg-theme-accent text-theme-bg font-bold py-3 px-6 min-h-[44px] rounded-xl transition-all active:scale-95 disabled:opacity-50 hover:bg-theme-text"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {status === "sending" ? "Sending..." : "Shoot Message"}
        </span>
        <div className="absolute inset-0 bg-theme-text translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </button>
    </form>
  );
}
