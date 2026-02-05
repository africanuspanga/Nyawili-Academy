import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { BookOpen, ShieldCheck, Sparkles, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us  -  Nyawili Tips",
  description: "Learn about Nyawili Tips, our mission, and how we deliver science-backed skincare education and consultation.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* INTRO / HERO */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
              <span className="h-2 w-2 rounded-full bg-[#FFD700]" />
              About Us
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900">
              Skincare education built on science, delivered with clarity.
            </h1>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              Nyawili Tips is a Tanzanian skincare brand making professional skincare knowledge accessible. 
              We cut through misinformation to provide clear, science-backed guidance for healthy skin.
            </p>
            </div>
            <div className="relative h-72 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
              <Image
                src="/more images 1.jpg"
                alt="Nyawili Tips community"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900">Our Story</h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Founded in Tanzania, Nyawili Tips began with a mission to provide real, actionable skincare education. 
              What started as educational content grew into a trusted resource for thousands.
            </p>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Today we offer free content, personalized consultations, and professional training through 
              Nyawili Tips Academy  -  helping individuals and aspiring specialists build confidence through knowledge.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900">What We Do</h2>
            <ul className="mt-4 space-y-4">
              {[
                { title: "Education", desc: "Free skincare tips and science-backed content", icon: BookOpen },
                { title: "Consultation", desc: "Personalized guidance and routine building", icon: ShieldCheck },
                { title: "Academy", desc: "Professional training for skincare specialists", icon: Users },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD700] text-black ring-1 ring-black/10 flex-shrink-0">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-medium text-neutral-900">{item.title}</div>
                    <div className="text-sm text-neutral-600">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-neutral-900 text-center">Our Values</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Science First", desc: "Evidence-based recommendations", icon: Sparkles },
              { title: "Clarity", desc: "Simple explanations for complex science", icon: BookOpen },
              { title: "Accessibility", desc: "Quality education for everyone", icon: Users },
              { title: "Integrity", desc: "Honest guidance, no product pushing", icon: ShieldCheck },
            ].map((value) => (
              <div key={value.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-neutral-200">
                    <value.icon className="h-5 w-5 text-neutral-900" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">{value.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600">{value.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { src: "/more iamges 3.jpg", alt: "Learning session" },
            { src: "/more images 4.jpg", alt: "Skincare routine focus" },
            { src: "/more images 5.jpg", alt: "Community support" },
          ].map((img) => (
            <div key={img.src} className="relative h-56 overflow-hidden rounded-3xl border border-neutral-200">
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="rounded-3xl bg-[#FFD700] p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-semibold text-neutral-900">Ready to start your journey?</h2>
                <p className="mt-4 text-neutral-800">
                  Whether you need personalized guidance or professional training, we are here to help.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                <Link href="/academy/enroll" className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition">
                  Join Academy
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-neutral-50 transition">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
