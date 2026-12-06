"use client";
import { useState, type FormEvent } from "react";
import { submitForm, validate, type FieldErrors, type FormKind } from "@/lib/forms";

type Rules = Parameters<typeof validate>[1];

export function useForm(kind: FormKind, rules: Rules) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // honeypot field filled → likely a bot
    const errs = validate(data, rules);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    setStatus("sending");
    try {
      await submitForm(kind, data);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return { errors, status, onSubmit, reset: () => setStatus("idle") };
}
