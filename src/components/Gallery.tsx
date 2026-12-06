"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type Img = { src: string; alt: string };

/** Photo grid with an accessible lightbox (native <dialog>, arrow keys, Esc to close). */
export function Gallery({ images }: { images: Img[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => { setIndex(i); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    const onClose = () => setIndex(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => { el.removeEventListener("keydown", onKey); el.removeEventListener("close", onClose); };
  }, [step]);

  const current = index !== null ? images[index] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""}>
            <button type="button" onClick={() => open(i)} className="group block h-full w-full overflow-hidden rounded-xl">
              <img src={img.src} alt={img.alt} width={1200} height={800} loading="lazy" decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} aria-label="Photo viewer" onClick={(e) => { if (e.target === dialog.current) close(); }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85">
        {current && (
          <figure className="relative flex w-[min(92vw,1100px)] flex-col items-center">
            <img src={current.src} alt={current.alt} className="max-h-[78vh] w-full rounded-lg object-contain" />
            <figcaption className="mt-3 text-center text-white">{current.alt} <span className="text-white/70">({(index ?? 0) + 1} / {images.length})</span></figcaption>
            <button type="button" onClick={close} aria-label="Close photo viewer" className="absolute -top-2 right-0 rounded-full bg-black/60 p-2 text-white hover:bg-black sm:-right-12"><Icon name="close" className="h-6 w-6" /></button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black"><Icon name="left" className="h-6 w-6" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black"><Icon name="right" className="h-6 w-6" /></button>
          </figure>
        )}
      </dialog>
    </>
  );
}
