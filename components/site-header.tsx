"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/academy", label: "Academy" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[var(--brand-yellow)] shadow-sm ring-1 ring-neutral-900/10 flex-shrink-0" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">NYAWILI</div>
              <div className="text-[11px] text-neutral-600 -mt-0.5">Tips & Academy</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {nav.map((i) => {
              const active = pathname === i.href;
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  className={[
                    "px-3 py-2 rounded-lg text-sm transition whitespace-nowrap",
                    active
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:bg-neutral-100",
                  ].join(" ")}
                >
                  {i.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/academy/enroll"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-yellow)] px-3 py-2 text-xs sm:text-sm font-semibold text-black shadow-sm ring-1 ring-black/10 hover:brightness-95 transition whitespace-nowrap"
            >
              Join Masterclass
            </Link>
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-neutral-800 hover:bg-neutral-100 transition"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[var(--brand-yellow)] ring-1 ring-black/10 flex-shrink-0" />
              <div>
                <div className="font-semibold tracking-wide">Nyawili Tips</div>
                <div className="text-sm text-neutral-600">Brand • Consultation • Academy</div>
              </div>
            </div>

            <p className="mt-4 text-sm text-neutral-600 max-w-md">
              Science-backed skincare education and consultation, plus structured professional training through Nyawilitips Academy.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                Online Masterclasses
              </span>
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                Mentorship
              </span>
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                Skin Consultation
              </span>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold">Explore</div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li><Link className="hover:text-neutral-900" href="/about">About</Link></li>
              <li><Link className="hover:text-neutral-900" href="/services">Services</Link></li>
              <li><Link className="hover:text-neutral-900" href="/academy">Academy</Link></li>
              <li><Link className="hover:text-neutral-900" href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>WhatsApp: <span className="text-neutral-900 font-medium">+255 749 408 094</span></li>
              <li className="text-neutral-600">Instagram: @nyawilitipsacademy</li>
              <li className="text-neutral-600">Instagram: @nyawilitips</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-neutral-500">
          <div> 2024 Nyawili Tips. All rights reserved.</div>
          <div className="flex gap-4">
            <Link className="hover:text-neutral-900" href="/privacy">Privacy</Link>
            <Link className="hover:text-neutral-900" href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
