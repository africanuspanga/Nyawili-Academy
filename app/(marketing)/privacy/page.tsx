import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy  -  Nyawili Tips",
  description: "How Nyawili Tips handles your information and privacy.",
}

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16">
          <div className="text-xs text-neutral-500">Last updated: February 5, 2026</div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-base text-neutral-600">
            We respect your privacy. This page explains what information we collect and how we use it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <div className="space-y-8 text-sm text-neutral-700">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Information We Collect</h2>
            <p className="mt-2">
              We may collect your name, phone number, email address, and details you send through forms or WhatsApp.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">How We Use Your Information</h2>
            <p className="mt-2">
              We use your information to respond to inquiries, provide consultation services, and support academy enrollment.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Sharing</h2>
            <p className="mt-2">
              We do not sell your data. We only share information when required to deliver services or comply with law.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Data Security</h2>
            <p className="mt-2">
              We take reasonable steps to protect your data. However, no method of transmission is 100% secure.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Contact</h2>
            <p className="mt-2">
              For privacy questions, contact us via WhatsApp or the contact page.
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
