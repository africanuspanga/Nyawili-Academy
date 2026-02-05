"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academy", label: "Academy" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-[78px] sm:h-[92px] items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/new nyawili tips logo.png"
              alt="Nyawili Tips"
              width={260}
              height={96}
              className="h-[70px] w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm transition whitespace-nowrap ${
                    isActive
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/academy/enroll"
              className="inline-flex items-center justify-center rounded-xl bg-[#FFD700] px-3 py-2 text-xs sm:text-sm font-semibold text-black shadow-sm ring-1 ring-black/10 hover:brightness-95 transition whitespace-nowrap"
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
