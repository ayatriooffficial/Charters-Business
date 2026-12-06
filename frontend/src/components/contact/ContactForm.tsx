"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { ADMIN_PUBLIC_API_BASE } from "@/lib/api";
import { trackAnalyticsEvent } from "@/lib/analytics";

type Field = {
  name: string;
  label: string;
  type?: "email" | "tel" | "textarea";
  autoComplete?: string;
  required?: boolean;
  options?: string[];
};

const enquiryTypeField: Field = {
  name: "enquiryType",
  label: "Enquiry Type",
  required: true,
  options: ["Admission", "Placement", "Business"],
};

const courseField: Field = {
  name: "course",
  label: "Course",
  required: true,
  options: [
    "CBA (Certified Business Accountant)",
    "DGM (Digital Growth & Marketing)",
    "TBM (Technology & Business Management)",
  ],
};

const companyField: Field = {
  name: "companyName",
  label: "Company Name",
  autoComplete: "organization",
  required: true,
};

const contactRows: Field[][] = [
  [{ name: "fullName", label: "Full Name", autoComplete: "name", required: true }],
  [
    { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  ],
];

const messageField: Field = { name: "message", label: "Message", type: "textarea" };

const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B30437]";
const controlClass = `${focusClass} block w-full rounded-lg border border-neutral-500 bg-white px-3 py-2.5 text-base aria-invalid:border-[#B30437] sm:text-sm`;
const fallbackLinkClass = `${focusClass} font-medium text-[#B30437] underline underline-offset-2`;

export default function ContactForm() {
  const formId = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [enquiryType, setEnquiryType] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const submitPending = useRef(false);

  const enquiryRow = [enquiryTypeField];
  if (enquiryType === "Admission" || enquiryType === "Placement") {
    enquiryRow.push(courseField);
  } else if (enquiryType === "Business") {
    enquiryRow.push(companyField);
  }
  const fieldRows = [...contactRows, enquiryRow, [messageField]];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitPending.current) return;

    setSubmitted(false);
    setFallbackUrl("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const fields = fieldRows.flat();
    const nextErrors: Record<string, string> = {};

    for (const { name, label, required, options } of fields) {
      if (required && !value(name)) {
        nextErrors[name] = options
          ? `Select an option for ${label.toLowerCase()}.`
          : `Enter your ${label.toLowerCase()}.`;
      }
    }

    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (value("email") && (email.validity.typeMismatch || !/^\S+@\S+\.\S+$/.test(value("email")))) {
      nextErrors.email = "Enter a valid email address.";
    }

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      flushSync(() => setErrors(nextErrors));
      const control = form.elements.namedItem(firstError);
      if (control instanceof HTMLElement) {
        control.focus();
      }
      return;
    }

    setErrors({});
    const payload = {
      fullName: value("fullName"),
      email: value("email"),
      phone: value("phone"),
      enquiryType,
      course: enquiryRow.includes(courseField) ? value("course") : "",
      companyName: enquiryType === "Business" ? value("companyName") : "",
      message: value("message"),
      website: value("website"),
    };

    submitPending.current = true;
    setSubmitting(true);
    try {
      const response = await fetch(`${ADMIN_PUBLIC_API_BASE}/contact-enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Contact enquiry submission failed");

      form.reset();
      setEnquiryType("");
      setSubmitted(true);
      trackAnalyticsEvent({ event: "generate_lead", form_name: "contact_enquiry" });
    } catch {
      const subject = `Contact enquiry: ${enquiryType} — ${payload.fullName}`;
      const body = fields
        .map(({ name, label }) => `${label}: ${value(name)}`)
        .join("\n")
        .replace(/\r?\n/g, "\r\n");
      setFallbackUrl(`mailto:info.chartersunion@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    } finally {
      submitPending.current = false;
      setSubmitting(false);
    }
  }

  function fieldId(name: string) {
    return `${formId}-${name}`;
  }

  function errorProps(name: string) {
    return {
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${fieldId(name)}-error` : undefined,
    };
  }

  function fieldError(name: string) {
    return errors[name] && (
      <p id={`${fieldId(name)}-error`} className="mt-1 text-sm text-[#B30437]">{errors[name]}</p>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="space-y-5">
      <div role="alert" className="empty:sr-only text-sm font-medium text-[#B30437]">
        {Object.keys(errors).length > 0 && "Review the highlighted fields and try again."}
      </div>

      <div role="status" className="empty:sr-only text-sm font-medium text-neutral-900">
        {submitted && "Thank you. Your enquiry was submitted successfully."}
      </div>
      <div role="alert" className="empty:sr-only text-sm font-medium text-[#B30437]">
        {fallbackUrl && (
          <>
            We couldn&apos;t submit your enquiry. Try again or{" "}
            <a href={fallbackUrl} className={fallbackLinkClass}>send it by email</a>.
          </>
        )}
      </div>

      <fieldset disabled={submitting} className="min-w-0 space-y-5">
        {fieldRows.map((row) => (
          <div key={row[0].name} className={row.length > 1 ? "grid gap-5 sm:grid-cols-2" : undefined}>
            {row.map(({ name, label, type, autoComplete, required, options }) => {
              const props = { id: fieldId(name), name, required, className: controlClass, ...errorProps(name) };

              return (
                <div key={name} className="min-w-0">
                  <label htmlFor={props.id} className="mb-1.5 block text-sm font-medium text-neutral-900">
                    {label}{required && <span aria-hidden="true"> *</span>}
                  </label>
                  {name === "enquiryType" ? (
                    <select
                      {...props}
                      value={enquiryType}
                      onChange={(event) => {
                        setEnquiryType(event.target.value);
                        setErrors({});
                        setFallbackUrl("");
                      }}
                    >
                      <option value="" disabled>Select an option</option>
                      {options?.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  ) : options ? (
                    <select {...props} defaultValue="">
                      <option value="" disabled>Select an option</option>
                      {options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  ) : type === "textarea" ? (
                    <textarea {...props} rows={4} />
                  ) : (
                    <input {...props} type={type ?? "text"} autoComplete={autoComplete} />
                  )}
                  {fieldError(name)}
                </div>
              );
            })}
          </div>
        ))}

        <div>
          <div className="hidden" aria-hidden="true">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className={`${focusClass} cursor-pointer rounded-full bg-[#B30437] px-6 py-3 text-sm font-semibold text-white hover:bg-[#90032d] disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {submitting ? "Submitting…" : "Submit"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
