"use client"

import { useMemo, useState } from "react"

export function ContactForm() {
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")

  const waText = useMemo(() => {
    const lines = [
      "Hello Nyawili Tips,",
      fullName ? `My name is ${fullName}.` : "My name is ...",
      phone ? `My phone is ${phone}.` : "",
      message ? `Message: ${message}` : "Message: ",
    ].filter(Boolean)
    return encodeURIComponent(lines.join("\n"))
  }, [fullName, phone, message])

  const waLink = `https://wa.me/255749408094?text=${waText}`

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl sm:text-3xl font-semibold">Send a WhatsApp message</div>
        <p className="mt-2 text-sm sm:text-base text-neutral-600">
          All messages go directly to our WhatsApp:{" "}
          <span className="font-semibold text-neutral-900">+255 749 408 094</span>
        </p>
      </div>

      <div className="grid gap-4">
        <label className="text-sm font-semibold text-neutral-800">
          Full Name
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]"
          />
        </label>

        <label className="text-sm font-semibold text-neutral-800">
          Phone
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+255 ..."
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]"
          />
        </label>

        <label className="text-sm font-semibold text-neutral-800">
          Message
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            placeholder="Tell us what you need help with"
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]"
          />
        </label>
      </div>

      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-full items-center justify-center rounded-2xl bg-neutral-900 px-5 py-4 text-base font-semibold text-white shadow-lg hover:opacity-95 transition"
      >
        Send on WhatsApp
      </a>

      <div className="rounded-2xl bg-neutral-50 p-4 text-xs text-neutral-600 ring-1 ring-neutral-200">
        Tip: Write a short message above, then tap the button to open WhatsApp with your text ready.
      </div>
    </div>
  )
}
