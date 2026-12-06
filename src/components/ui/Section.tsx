import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, intro, center = false, light = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-gold-400" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-2 text-3xl leading-tight sm:text-4xl ${light ? "!text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-brand-100" : "text-slate-600"}`}>{intro}</p>}
    </Reveal>
  );
}

export function Section({ id, children, className = "", tone = "white" }: { id?: string; children: ReactNode; className?: string; tone?: "white" | "paper" | "dark" }) {
  const bg = tone === "paper" ? "bg-paper" : tone === "dark" ? "bg-brand-800 text-brand-100" : "bg-white";
  return (
    <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="relative overflow-hidden bg-brand-800 py-16 text-white sm:py-20">
      <div aria-hidden className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="container-x relative">
        <p className="eyebrow !text-gold-400">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl !text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-brand-100">{intro}</p>}
      </div>
    </header>
  );
}
