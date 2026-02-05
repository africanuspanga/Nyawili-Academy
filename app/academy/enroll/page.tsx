import { Metadata } from "next";
import Link from "next/link";
import { EnrollmentForm } from "./enrollment-form";

export const metadata: Metadata = {
  title: "Register Interest  -  Nyawili Tips Academy",
  description: "Register your interest in Nyawili Tips Academy and start your skincare education journey.",
};

export default function EnrollPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                Nyawili Tips Academy
              </div>
              <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                Register Interest
              </h1>
              <p className="mt-2 text-neutral-600 max-w-2xl">
                Share your details and we will contact you with the next intake details and enrollment steps.
              </p>
            </div>
            <Link
              href="/academy"
              className="hidden sm:inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
            >
              Back to Academy
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="text-sm font-semibold">Enrollment Form</div>
            <p className="mt-2 text-sm text-neutral-600">
              Please ensure your phone number is correct (WhatsApp preferred).
            </p>

            <div className="mt-6">
              <EnrollmentForm />
            </div>
          </div>

          <div className="rounded-3xl bg-[var(--brand-yellow)] p-7 sm:p-8 ring-1 ring-black/10 shadow-sm">
            <div className="text-sm font-semibold text-black">What happens next?</div>
            <ul className="mt-4 space-y-3 text-sm text-black/80">
              {[
                "We review your interest form",
                "We contact you with schedule & intake details",
                "We share payment and onboarding steps",
                "You get added to the learning group when confirmed",
              ].map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-neutral-900" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-neutral-900 p-5 text-white">
              <div className="text-xs text-white/80">WhatsApp</div>
              <div className="mt-1 text-lg font-semibold">+255 749 408 094</div>
              <div className="mt-2 text-xs text-white/70">
                Message us anytime if you need help registering.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
