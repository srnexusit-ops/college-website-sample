// ─── Form validation & submission ─────────────────────────────────────────────
// BACKEND HOOK: forms POST JSON to the endpoint in NEXT_PUBLIC_ENQUIRY_ENDPOINT / NEXT_PUBLIC_CONTACT_ENDPOINT.
// Point these at Formspree, Web3Forms, a serverless function, or your own API.
// If no endpoint is set, the site runs in demo mode and simulates a successful submission.

export type FormKind = "enquiry" | "contact";
export type FieldErrors = Record<string, string>;

const endpoints: Record<FormKind, string | undefined> = {
  enquiry: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT,
  contact: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT,
};

export async function submitForm(kind: FormKind, data: Record<string, string>): Promise<void> {
  const endpoint = endpoints[kind];
  if (!endpoint) {
    // Demo mode — replace with a real endpoint before going live.
    await new Promise((r) => setTimeout(r, 800));
    console.info(`[demo] ${kind} form submitted`, data);
    return;
  }
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, formType: kind, submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Submission failed with status ${res.status}`);
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^(\+?\d{1,3}[\s-]?)?\d{10}$/;

type Rule = { required?: boolean; email?: boolean; phone?: boolean; min?: number; max?: number; label: string };

export function validate(data: Record<string, string>, rules: Record<string, Rule>): FieldErrors {
  const errors: FieldErrors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const value = (data[field] ?? "").trim();
    if (rule.required && !value) errors[field] = `Please enter your ${rule.label.toLowerCase()}.`;
    else if (!value) continue;
    else if (rule.email && !emailRe.test(value)) errors[field] = "Please enter a valid email address, e.g. name@example.com.";
    else if (rule.phone && !phoneRe.test(value.replace(/\s/g, ""))) errors[field] = "Please enter a valid 10-digit phone number.";
    else if (rule.min && value.length < rule.min) errors[field] = `${rule.label} must be at least ${rule.min} characters.`;
    else if (rule.max && value.length > rule.max) errors[field] = `${rule.label} must be under ${rule.max} characters.`;
  }
  return errors;
}
