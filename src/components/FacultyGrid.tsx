"use client";
import { useEffect, useMemo, useState } from "react";
import { faculty } from "@/data/faculty";
import { departments } from "@/data/departments";
import { Avatar } from "@/components/ui/Avatar";

export function FacultyGrid() {
  const [dept, setDept] = useState("All");
  const [query, setQuery] = useState("");

  // Support deep links like /faculty/?dept=CSE
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("dept");
    if (d && departments.some((x) => x.short === d)) setDept(d);
  }, []);

  const choose = (d: string) => {
    setDept(d);
    const url = new URL(window.location.href);
    if (d === "All") url.searchParams.delete("dept"); else url.searchParams.set("dept", d);
    window.history.replaceState(null, "", url);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty.filter((f) => (dept === "All" || f.department === dept) &&
      (!q || [f.name, f.specialisation, f.designation].some((s) => s.toLowerCase().includes(q))));
  }, [dept, query]);

  const options = ["All", ...departments.map((d) => d.short)];

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by department" className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button key={o} type="button" aria-pressed={dept === o} onClick={() => choose(o)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${dept === o ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 text-slate-700 hover:border-brand-700 hover:text-brand-700"}`}>
              {o === "All" ? "All departments" : o}
            </button>
          ))}
        </div>
        <div className="lg:w-72">
          <label htmlFor="faculty-search" className="sr-only">Search faculty</label>
          <input id="faculty-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or specialisation" className="field" />
        </div>
      </div>
      <p className="mb-4 text-sm text-slate-600" aria-live="polite">Showing {list.length} faculty member{list.length === 1 ? "" : "s"}{dept !== "All" ? ` in ${departments.find((d) => d.short === dept)?.name}` : ""}.</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((f) => (
          <li key={f.name} className="card flex flex-col items-center p-6 text-center transition hover:shadow-md">
            <Avatar name={f.name} photo={f.photo} size="h-24 w-24 text-3xl" />
            <h3 className="mt-4 text-lg">{f.name}</h3>
            <p className="text-sm font-medium text-brand-700">{f.designation}</p>
            <p className="mt-2 text-sm text-slate-600">{f.qualification}</p>
            <p className="mt-3 inline-flex rounded-full bg-paper px-3 py-1 text-xs font-medium text-slate-700">{f.department} · {f.specialisation}</p>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="py-12 text-center text-slate-600">No faculty match your search.</p>}
    </>
  );
}
