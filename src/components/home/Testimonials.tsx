"use client";
import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);
  return (
    <div className="mx-auto max-w-3xl text-center" aria-roledescription="carousel" aria-label="Testimonials">
      <Icon name="quote" className="mx-auto h-10 w-10 text-gold-400" />
      <figure aria-live="polite" key={i} className="animate-[fadein_.5s_ease]">
        <blockquote className="mt-6 font-serif text-2xl leading-relaxed text-white sm:text-3xl">&ldquo;{t.quote}&rdquo;</blockquote>
        <figcaption className="mt-8 flex items-center justify-center gap-4 text-left">
          <Avatar name={t.name} size="h-12 w-12 text-base" />
          <span><span className="block font-semibold text-white">{t.name}</span><span className="block text-sm text-brand-100">{t.role}</span></span>
        </figcaption>
      </figure>
      <div className="mt-10 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-white/30 p-2 text-white hover:bg-white/10"><Icon name="left" /></button>
        <div className="flex gap-2">
          {testimonials.map((x, j) => (
            <button key={x.name} type="button" onClick={() => setI(j)} aria-label={`Show testimonial ${j + 1} of ${testimonials.length}`} aria-current={j === i}
              className={`h-2.5 rounded-full transition-all ${j === i ? "w-8 bg-gold-500" : "w-2.5 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-white/30 p-2 text-white hover:bg-white/10"><Icon name="right" /></button>
      </div>
    </div>
  );
}
