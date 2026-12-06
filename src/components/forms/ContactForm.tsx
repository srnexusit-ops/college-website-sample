"use client";
import { Field, FormStatus } from "./Field";
import { useForm } from "./useForm";

const queryTypes = ["Admissions", "Academics", "Placements / Recruiting", "Fees & Scholarships", "Hostel", "Media", "Other"];

export function ContactForm() {
  const { errors, status, onSubmit, reset } = useForm("contact", {
    name: { required: true, label: "Name", min: 2 },
    email: { required: true, email: true, label: "Email" },
    phone: { phone: true, label: "Phone" },
    queryType: { required: true, label: "Query type" },
    message: { required: true, label: "Message", min: 10, max: 2000 },
  });

  if (status === "success") return <FormStatus status="success" onReset={reset} successText="We usually reply within two working days." />;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field id="c-name" label="Name" required error={errors.name}>
        {(a) => <input {...a} name="name" autoComplete="name" className="field" />}
      </Field>
      <Field id="c-email" label="Email" required error={errors.email}>
        {(a) => <input {...a} name="email" type="email" autoComplete="email" className="field" />}
      </Field>
      <Field id="c-phone" label="Phone (optional)" error={errors.phone}>
        {(a) => <input {...a} name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" />}
      </Field>
      <Field id="c-type" label="Query type" required error={errors.queryType}>
        {(a) => (
          <select {...a} name="queryType" defaultValue="" className="field">
            <option value="" disabled>Choose one</option>
            {queryTypes.map((q) => <option key={q}>{q}</option>)}
          </select>
        )}
      </Field>
      <Field id="c-message" label="Message" required error={errors.message} className="sm:col-span-2">
        {(a) => <textarea {...a} name="message" rows={5} className="field" />}
      </Field>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2"><FormStatus status={status} successText="" /></div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-dark" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      </div>
    </form>
  );
}
