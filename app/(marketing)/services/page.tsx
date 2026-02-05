import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ClipboardCheck, FlaskConical, GraduationCap, Sparkles, Target, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Services  -  Nyawili Tips",
  description: "Skincare consultations, routine building, ingredient education, and professional mentorship.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* INTRO / HERO */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
              <span className="h-2 w-2 rounded-full bg-[#FFD700]" />
              Services
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900">
              Skincare support designed for clarity and results.
            </h1>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              Choose a service that matches your goal: personal guidance, routine building, 
              ingredient education, or professional training through the Academy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-2xl bg-[#FFD700] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition">
                Book Consultation
              </Link>
              <Link href="/academy" className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition">
                Explore Academy
              </Link>
            </div>
            </div>
            <div className="relative h-72 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
              <Image
                src="/more images too.jpg"
                alt="Skincare services"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT / SERVICES GRID */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-semibold text-neutral-900">What We Offer</h2>
        <p className="mt-2 text-neutral-600">Each service is built around understanding your skin and choosing the right routine.</p>
        
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {[
            {
              title: "Skincare Consultation",
              desc: "Guidance based on your skin concerns and routine habits.",
              bullets: ["Skin type & concern assessment", "Routine review + improvements", "Product/ingredient guidance", "Clear next steps"],
              icon: ClipboardCheck,
            },
            {
              title: "Routine Building",
              desc: "A simple routine tailored to your goals and lifestyle.",
              bullets: ["AM/PM routine structure", "Ingredient selection clarity", "How to introduce products safely", "Consistency plan"],
              icon: Target,
            },
            {
              title: "Ingredients & Product Education",
              desc: "Understand what ingredients do and how to choose wisely.",
              bullets: ["How to read labels", "Actives vs supporting ingredients", "What to avoid for your skin", "Building confidence in choices"],
              icon: FlaskConical,
            },
            {
              title: "Mentorship & Learning Support",
              desc: "Support that helps you apply knowledge confidently.",
              bullets: ["Guided learning and Q&A", "Understanding skincare science", "Practical routine decisions", "Path to Academy training"],
              icon: Users,
            },
          ].map((service) => (
            <div key={service.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD700] text-black ring-1 ring-black/10">
                  <service.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">{service.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{service.desc}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm text-neutral-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-neutral-900 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href="/contact" className="inline-flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-95 transition">
                  Book This Service
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-neutral-900 text-center">How It Works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { step: "1", title: "Tell us your goal", desc: "Share your skin concerns and what you want to improve", icon: Sparkles },
              { step: "2", title: "Get a clear plan", desc: "We guide routine building and ingredient choices", icon: GraduationCap },
              { step: "3", title: "Stay supported", desc: "Follow up and adjust to keep progress consistent", icon: Users },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD700] text-sm font-semibold text-black">
                  {item.step}
                </span>
                <div className="mx-auto mt-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-neutral-200">
                  <item.icon className="h-5 w-5 text-neutral-900" />
                </div>
                <h3 className="mt-4 font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="rounded-3xl bg-[#FFD700] p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-semibold text-neutral-900">Want professional training instead?</h2>
                <p className="mt-4 text-neutral-800">
                  Explore Nyawili Tips Academy for structured learning, mentorship, and certification.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                <Link href="/academy/enroll" className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition">
                  Register Interest
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-neutral-50 transition">
                  Ask Questions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
