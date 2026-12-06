import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-4 text-slate-600">It may have moved. Try the home page or get in touch.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-dark">Back to home</Link>
        <Link href="/contact/" className="btn btn-outline-dark">Contact us</Link>
      </div>
    </section>
  );
}
