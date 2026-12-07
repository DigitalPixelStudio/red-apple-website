"use client";
import { useState } from "react";
import Link from "next/link";
import { SITE, wa } from "@/lib/site";
import { track } from "@/lib/analytics";
import { LineIcon } from "./Icons";
import SmartImg from "./SmartImg";

const LINKS = [
  { href: "/#ecosystem-3d", label: "Devices" },
  { href: "/#services-grid", label: "Repairs" },
  { href: "/#glass-lab", label: "Glass Lab" },
  { href: "/#estimate", label: "Pricing & Quote" },
  { href: "/#paired-crm", label: "Repair Status" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#halasuru-map", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="site-header sticky inset-x-0 top-0 z-50"
    >
      <span className="header-beam" aria-hidden="true" />
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3 md:pt-12 lg:px-8">
        <Link href="/#hero" className="group flex items-center gap-2.5" aria-label="Red Apple Mobile Repair Store home">
          <SmartImg
            src="/logo.png"
            alt="Red Apple Mobile Repair Store"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 rounded-[10px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <span className="leading-tight">
            <span className="brand-name block whitespace-nowrap font-apple text-[18px] font-extrabold tracking-tight">Red Apple</span>
            <span className="brand-sub block whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.2em]">Mobile Repair Store</span>
          </span>
        </Link>

        <div className="hidden items-center gap-3.5 xl:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-[12.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={wa("Hi Red Apple Mobile Repair Store! I need a repair estimate.")}
            target="_blank" rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source: "navbar" })}
            className="hidden sm:inline-flex items-center gap-2 rounded-[var(--cta-radius)] bg-[var(--cta-dark)] px-4 py-2 text-[13px] font-bold text-white transition-transform hover:scale-[1.03] shadow-md"
          >
            <LineIcon name="whatsapp" size={16} />
            WhatsApp
          </a>
          <a
            href={SITE.phoneHref}
            onClick={() => track("call_click", { source: "navbar" })}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[var(--cta-radius)] border border-black/10 bg-white/70 px-4 py-2 text-[13px] font-semibold text-[var(--text)] transition-colors hover:bg-white"
          >
            <LineIcon name="call" size={14} />
            Call
          </a>
          <button
            onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-xl bg-black/[0.05] text-[var(--text)] xl:hidden"
          >
            <LineIcon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-4 mb-4 rounded-3xl bg-white p-6 shadow-2xl xl:hidden">
          <div className="grid gap-1">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-[15px] font-medium text-[var(--text)] hover:bg-black/[0.04]">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <a href={wa("Hi Red Apple Mobile Repair Store!")} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-[var(--cta-radius)] bg-[var(--cta-dark)] px-5 py-3 text-center text-[14px] font-bold text-white flex items-center justify-center gap-2">
              <LineIcon name="whatsapp" size={16} /> WhatsApp
            </a>
            <a href={SITE.phoneHref} className="flex-1 rounded-[var(--cta-radius)] border border-black/10 bg-white px-5 py-3 text-center text-[14px] font-semibold flex items-center justify-center gap-2">
              <LineIcon name="call" size={16} /> Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
