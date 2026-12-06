"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} — home`}>
      <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-700 font-serif text-xl font-bold text-gold-400">N</span>
      <span className="leading-tight">
        <span className="block font-serif text-lg font-semibold text-brand-800">Northbridge</span>
        <span className="block whitespace-nowrap text-[11px] uppercase tracking-wider text-slate-600">Institute of Engg. & Technology</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenMenu(null); setMobileOpen(false); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]));

  return (
    <header ref={navRef} className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-slate-200 shadow-md" : "border-transparent"}`}>
      <nav aria-label="Main" className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />

        {/* Desktop */}
        <ul className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => (
            <li key={item.label} className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => item.children && setOpenMenu(null)}>
              {item.children ? (
                <>
                  <button type="button" aria-expanded={openMenu === item.label} aria-controls={`menu-${item.label}`}
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium hover:text-brand-700 ${isActive(item.href) ? "text-brand-700" : "text-slate-700"}`}>
                    {item.label}
                    <Icon name="chevron" className={`h-4 w-4 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                  </button>
                  <ul id={`menu-${item.label}`} hidden={openMenu !== item.label}
                    className="absolute left-0 top-full w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={() => setOpenMenu(null)} className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-800">{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium hover:text-brand-700 ${isActive(item.href) ? "text-brand-700" : "text-slate-700"}`}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/admissions/#enquiry" className="btn btn-primary hidden whitespace-nowrap sm:inline-flex">Apply Now</Link>
          <button type="button" className="rounded-md p-2 text-brand-800 hover:bg-brand-50 xl:hidden"
            aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}>
            <Icon name={mobileOpen ? "close" : "menu"} className="h-7 w-7" />
          </button>
        </div>
      </nav>

      {/* Mobile */}
      <div id="mobile-menu" hidden={!mobileOpen} className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 bg-white xl:hidden">
        <ul className="container-x py-4">
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-slate-100 last:border-0">
              {item.children ? (
                <details>
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium text-slate-800">
                    {item.label}<Icon name="chevron" className="h-4 w-4" />
                  </summary>
                  <ul className="pb-3 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}><Link href={c.href} onClick={() => setMobileOpen(false)} className="block py-2 text-slate-700 hover:text-brand-700">{c.label}</Link></li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link href={item.href} onClick={() => setMobileOpen(false)} aria-current={isActive(item.href) ? "page" : undefined} className="block py-3 font-medium text-slate-800">{item.label}</Link>
              )}
            </li>
          ))}
          <li className="pt-4"><Link href="/admissions/#enquiry" className="btn btn-primary w-full">Apply Now</Link></li>
        </ul>
      </div>
    </header>
  );
}
