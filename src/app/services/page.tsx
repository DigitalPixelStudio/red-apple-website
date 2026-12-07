import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICE_PAGES, SITE, baseUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apple Repair Services in Halasuru, Bengaluru",
  description: "Explore iPhone, iPad, Apple Watch, AirPods and MacBook repair services at Red Apple Mobile Repair in Halasuru, Bengaluru.",
  alternates: { canonical: `${baseUrl}/services` },
  openGraph: {
    title: "Apple Repair Services in Halasuru, Bengaluru",
    description: "Explore our device-specific repair services, diagnostics and specialist glass restoration.",
    url: `${baseUrl}/services`,
    type: "website",
  },
};

export default function ServicesIndexPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24 pt-28">
        <section className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-600">Independent Apple repair studio · Halasuru</p>
          <h1 className="mt-3 max-w-3xl font-apple text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">Repair services for your Apple devices</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">Choose a service to see supported devices, repair details and the estimate flow. Final pricing and turnaround are confirmed after model-specific diagnosis.</p>
          <p className="mt-3 text-xs font-semibold text-[var(--text-muted)]">{SITE.address} · {SITE.hours}</p>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PAGES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-lg">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-red-600">{service.short}</span>
                <h2 className="mt-2 font-apple text-lg font-bold text-[var(--text)] group-hover:text-red-600">{service.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{service.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[var(--text)]">Explore service <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="font-apple text-lg font-bold text-[var(--text)]">Need help choosing?</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Use the estimate flow or contact the Halasuru team before visiting.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/quote" className="rounded-full bg-[var(--cta-dark)] px-5 py-2.5 text-xs font-bold text-white">Get an estimate</Link>
              <Link href="/contact" className="rounded-full border border-[var(--border)] bg-white px-5 py-2.5 text-xs font-bold text-[var(--text)]">Contact the store</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
