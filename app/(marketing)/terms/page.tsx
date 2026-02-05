import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service  -  Nyawili Tips",
  description: "Terms for using Nyawili Tips services and academy resources.",
}

export default function TermsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16">
          <div className="text-xs text-neutral-500">Last updated: February 5, 2026</div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">Terms of Service</h1>
          <p className="mt-4 text-base text-neutral-600">
            These terms govern your use of Nyawili Tips website, services, and academy content.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <div className="space-y-8 text-sm text-neutral-700">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Use of Content</h2>
            <p className="mt-2">
              Educational content is for personal learning. Do not copy or republish without permission.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Consultations</h2>
            <p className="mt-2">
              Consultations provide general skincare guidance. For medical issues, please consult a licensed clinician.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Academy Enrollment</h2>
            <p className="mt-2">
              Enrollment is subject to availability and intake schedules. Fees and terms may change per cohort.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Conduct</h2>
            <p className="mt-2">
              Be respectful to staff and learners. We reserve the right to deny service for abusive behavior.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Contact</h2>
            <p className="mt-2">
              Questions about these terms can be sent through our contact page.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
          >
            Contact us
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}
