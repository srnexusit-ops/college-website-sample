"use client";
import { Field, FormStatus } from "./Field";
import { useForm } from "./useForm";
import { enquiryProgrammes } from "@/data/admissions";

export function EnquiryForm({ idPrefix = "enq" }: { idPrefix?: string }) {
  const { errors, status, onSubmit, reset } = useForm("enquiry", {
    name: { required: true, label: "Full name", min: 2 },
    email: { required: true, email: true, label: "Email" },
    phone: { required: true, phone: true, label: "Phone number" },
    programme: { required: true, label: "Programme of interest" },
  });
  const id = (f: string) => `${idPrefix}-${f}`;

  if (status === "success") return <FormStatus status="success" onReset={reset} successText="Our admissions team will call you within one working day." />;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field id={id("name")} label="Full name" required error={errors.name}>
        {(a) => <input {...a} name="name" autoComplete="name" className="field" />}
      </Field>
      <Field id={id("email")} label="Email" required error={errors.email}>
        {(a) => <input {...a} name="email" type="email" autoComplete="email" className="field" />}
      </Field>
      <Field id={id("phone")} label="Phone number" required error={errors.phone}>
        {(a) => <input {...a} name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" />}
      </Field>
      <Field id={id("programme")} label="Programme of interest" required error={errors.programme}>
        {(a) => (
          <select {...a} name="programme" defaultValue="" className="field">
            <option value="" disabled>Select a programme</option>
            {enquiryProgrammes.map((p) => <option key={p}>{p}</option>)}
          </select>
        )}
      </Field>
      <Field id={id("message")} label="Your question (optional)" className="sm:col-span-2">
        {(a) => <textarea {...a} name="message" rows={3} className="field" />}
      </Field>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2"><FormStatus status={status} successText="" /></div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-dark w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit enquiry"}
        </button>
      </div>
    </form>
  );
}
