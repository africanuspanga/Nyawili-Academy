import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center">
              <Image
                src="/new nyawili tips logo.png"
                alt="Nyawili Tips"
                width={280}
                height={110}
                className="h-20 w-auto"
              />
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
              <li><Link className="hover:text-neutral-900" href="/academy">Academy</Link></li>
              <li><Link className="hover:text-neutral-900" href="/services">Services</Link></li>
              <li><Link className="hover:text-neutral-900" href="/blog">Blog</Link></li>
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
          <div>© {new Date().getFullYear()} Nyawili Tips. All rights reserved.</div>
          <div className="flex gap-4">
            <Link className="hover:text-neutral-900" href="/blog">Blog</Link>
            <Link className="hover:text-neutral-900" href="/privacy">Privacy</Link>
            <Link className="hover:text-neutral-900" href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
