"use client";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

/** Floating "Enquire Now" button that opens a native <dialog> (built-in focus trap + Esc to close). */
export function EnquireButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()}
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-brand-900/20 transition hover:-translate-y-0.5 hover:bg-gold-400">
        <Icon name="chat" />Enquire Now
      </button>
      <dialog ref={dialog} aria-labelledby="enquiry-title"
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        className="m-auto w-[min(92vw,40rem)] rounded-2xl p-0 shadow-2xl backdrop:bg-brand-900/60">
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="enquiry-title" className="text-2xl">Admissions enquiry</h2>
              <p className="mt-1 text-sm text-slate-600">Leave your details and a counsellor will call you back.</p>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-md p-1 text-slate-600 hover:bg-slate-100" aria-label="Close enquiry form">
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>
          <EnquiryForm idPrefix="modal" />
        </div>
      </dialog>
    </>
  );
}
