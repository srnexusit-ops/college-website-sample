"use client";
import { useEffect, useRef, useState } from "react";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value); // render final value for SSR/no-JS
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

export function Stats({ items }: { items: { value: number; suffix: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-xl lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse bg-white p-6 text-center sm:p-8">
          <dt className="mt-1 text-sm font-medium text-slate-600">{s.label}</dt>
          <dd className="font-serif text-4xl font-semibold text-brand-700 sm:text-5xl">
            <span className="sr-only">{s.value.toLocaleString("en-IN")}{s.suffix}</span>
            <span aria-hidden><CountUp value={s.value} suffix={s.suffix} /></span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
