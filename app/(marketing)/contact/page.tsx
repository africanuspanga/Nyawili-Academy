import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact  -  Nyawili Tips",
  description: "Get in touch with Nyawili Tips for skincare consultations and inquiries.",
};

function ContactCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="mt-2 text-sm text-neutral-600">{desc}</div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--brand-yellow)] blur-3xl opacity-70" />
          <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-neutral-200 blur-3xl opacity-60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
              Contact
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
              Let's talk. We will guide you to the next step.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-neutral-700">
              Send a message for consultation, skincare guidance, or academy enrollment.
              We respond via WhatsApp or email.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/academy/enroll"
                className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
              >
                Register for Academy
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* FORM */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="text-sm font-semibold">Send a message</div>
            <p className="mt-2 text-sm text-neutral-600">
              Fill the form and we will get back to you. WhatsApp number is recommended.
            </p>

            <ContactForm />
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-4">
            <div className="rounded-3xl bg-[var(--brand-yellow)] p-7 sm:p-8 ring-1 ring-black/10 shadow-sm">
              <div className="text-sm font-semibold text-black">Quick contact</div>
              <div className="mt-3 rounded-2xl bg-neutral-900 p-5 text-white">
                <div className="text-xs text-white/80">WhatsApp</div>
                <div className="mt-1 text-lg font-semibold">+255 749 408 094</div>
                <div className="mt-2 text-xs text-white/70">
                  Message us anytime for consultation or enrollment help.
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-black/10">
                  <div className="text-xs text-black/70">Instagram</div>
                  <div className="mt-1 text-sm font-semibold text-black">@nyawilitips</div>
                </div>
                <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-black/10">
                  <div className="text-xs text-black/70">Instagram</div>
                  <div className="mt-1 text-sm font-semibold text-black">@nyawilitipsacademy</div>
                </div>
              </div>
            </div>

            <ContactCard
              title="Typical reasons people contact us"
              desc="Consultation • Routine building • Ingredient guidance • Academy enrollment"
            />
            <ContactCard
              title="Want structured training?"
              desc="Visit the Academy page and register interest for the next intake."
            />

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="font-semibold">Next steps</div>
              <p className="mt-2 text-sm text-neutral-600">
                If your goal is professional learning, go to the Academy enrollment form.
                If you need personal guidance, send a message here for consultation.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/academy/enroll"
                  className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                >
                  Academy enroll
                </Link>
                <Link
                  href="/academy"
                  className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="font-semibold">Careers</div>
              <p className="mt-2 text-sm text-neutral-600">
                Official{" "}
                <a
                  href="https://www.cvchapchap.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition"
                >
                  skincare jobs
                </a>{" "}
                and trainer openings at Nyawili Tips Academy are announced only on this website.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold">Our space</div>
              <p className="mt-2 text-sm text-neutral-600">
                A calm learning environment for skincare education and consultation.
              </p>
              <div className="mt-4 relative h-44 overflow-hidden rounded-2xl ring-1 ring-neutral-200">
                <Image src="/more images 4.jpg" alt="Nyawili Tips space" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
