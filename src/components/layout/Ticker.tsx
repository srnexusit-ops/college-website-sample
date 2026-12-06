"use client";
import Link from "next/link";
import { useState } from "react";
import { announcements } from "@/data/announcements";
import { Icon } from "@/components/ui/Icon";

export function Ticker() {
  const [paused, setPaused] = useState(false);
  const items = [...announcements, ...announcements]; // duplicated for a seamless loop
  return (
    <div className={`bg-brand-900 text-sm text-white ${paused ? "ticker-paused" : ""}`}>
      <div className="container-x flex items-center gap-3 py-2">
        <span className="shrink-0 rounded bg-gold-500 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-brand-900">Notices</span>
        {/* Screen readers get a static list; the animated copy is hidden from them. */}
        <ul className="sr-only">
          {announcements.map((a) => <li key={a.text}>{a.href ? <Link href={a.href}>{a.text}</Link> : a.text}</li>)}
        </ul>
        <div className="relative flex-1 overflow-hidden" aria-hidden="true"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <ul className="ticker-track flex w-max gap-12 whitespace-nowrap">
            {items.map((a, i) => (
              <li key={i}>
                {a.href ? <Link href={a.href} tabIndex={-1} className="hover:text-gold-400 hover:underline">{a.text}</Link> : a.text}
              </li>
            ))}
          </ul>
        </div>
        <button type="button" onClick={() => setPaused((p) => !p)} className="shrink-0 rounded p-1 hover:bg-white/10"
          aria-label={paused ? "Resume notice ticker" : "Pause notice ticker"}>
          <Icon name={paused ? "play" : "pause"} className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
