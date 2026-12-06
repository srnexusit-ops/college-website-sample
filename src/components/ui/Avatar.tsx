// Initials avatar used until real photos are added.
const tones = ["bg-brand-100 text-brand-800", "bg-gold-100 text-gold-700", "bg-emerald-100 text-emerald-800", "bg-rose-100 text-rose-800", "bg-violet-100 text-violet-800"];

export function Avatar({ name, photo, size = "h-20 w-20 text-2xl" }: { name: string; photo?: string; size?: string }) {
  if (photo) return <img src={photo} alt="" loading="lazy" decoding="async" className={`${size} rounded-full object-cover`} />;
  const initials = name.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.|Shri|\(Dr\.\)|\s)+/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  const tone = tones[name.length % tones.length];
  return <span aria-hidden className={`${size} ${tone} inline-flex shrink-0 items-center justify-center rounded-full font-serif font-semibold`}>{initials}</span>;
}
