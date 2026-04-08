import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  BookOpen,
  Sparkles,
  ShieldCheck,
  Users,
  Laptop,
  WandSparkles,
  MessageCircle,
  Lightbulb,
} from "lucide-react";
import { blogHighlights } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Nyawili Tips  -  Skincare Knowledge, Real Results",
  description: "Science-backed skincare guidance, consultations, and professional training through Nyawili Tips Academy.",
};

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-neutral-600">{label}</div>
    </div>
  );
}

function Feature({
  title,
  desc,
  icon: Icon,
}: {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-yellow)] ring-1 ring-black/10">
          <Icon className="h-5 w-5 text-neutral-900" />
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <p className="mt-1 text-sm text-neutral-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function Testimonial({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="text-[32px] leading-none text-[var(--brand-yellow)]">“</div>
      <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{quote}</p>
      <div className="mt-4">
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-xs text-neutral-600">{role}</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--brand-yellow)] blur-3xl opacity-60" />
          <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-neutral-200 blur-3xl opacity-60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-16 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
                Nyawili Tips • Consultation • Academy
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
                Skincare knowledge that feels simple and works in real life.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-neutral-700 max-w-xl">
                Nyawili Tips brings you science-backed skincare guidance, professional consultation, and structured learning through Nyawili Tips Academy.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/academy"
                  className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
                >
                  Explore Academy
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                >
                  Book Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
                >
                  View Services
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Stat value="Online" label="Masterclasses & mentorship" />
                <Stat value="Science" label="Anatomy • Ingredients • Skin health" />
                <Stat value="Support" label="Guidance from learning to practice" />
              </div>
            </div>

            {/* Right visual card */}
            <div className="relative">
              <div className="rounded-3xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="relative min-h-[340px] sm:min-h-[460px] bg-neutral-50">
                  <Image
                    src="/new hero image.jpg"
                    alt="Nyawili Tips hero"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 p-6">
                  <div>
                    <div className="text-sm font-semibold">Skincare Masterclass</div>
                    <div className="mt-1 text-sm text-neutral-600">
                      Learn skincare from fundamentals to consultation skills.
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/academy/enroll"
                      className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-4 py-2 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                    >
                      Join Masterclass
                    </Link>
                    <Link
                      href="/academy"
                      className="inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Everything you need for confident skincare</h2>
            <p className="mt-3 text-neutral-600">
              Whether you are starting your skincare journey, booking a consultation, or training professionally  -  Nyawili gives you a structured path.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Feature
              title="Consultation-ready knowledge"
              desc="Learn how to understand skin types, concerns, and routines with clarity."
              icon={ShieldCheck}
            />
            <Feature
              title="Ingredients made simple"
              desc="Build confidence reading labels and selecting what actually helps."
              icon={Sparkles}
            />
            <Feature
              title="Fundamentals first"
              desc="A strong foundation: anatomy, skin health science, and skincare basics."
              icon={BookOpen}
            />
            <Feature
              title="Mentorship support"
              desc="Guidance that helps you apply what you learn in real situations."
              icon={Users}
            />
            <Feature
              title="Modern online learning"
              desc="Access sessions and content remotely, from anywhere."
              icon={Laptop}
            />
            <Feature
              title="Brand + Academy in one place"
              desc="One trusted platform for tips, services, and professional training."
              icon={WandSparkles}
            />
          </div>
        </div>
      </section>

      {/* VIDEO SUMMARY */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                <MessageCircle className="h-3.5 w-3.5" />
                Nyawili Tips in 2 minutes
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                A quick overview of Nyawili Tips and Nyawili Tips Academy
              </h2>
              <p className="mt-3 text-neutral-600">
                Watch the short video to see how our tips, consultation services, and professional training come together in one clear journey.
              </p>
              <p className="mt-2 text-sm text-neutral-500">
                The video is served directly from the site&apos;s public assets so it works the same locally and on Vercel.
              </p>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm">
              <video
                className="mx-auto w-full max-w-sm aspect-[9/16] rounded-2xl bg-black object-cover"
                controls
                playsInline
                preload="metadata"
                muted
                autoPlay
                poster="/new hero image.jpg"
                aria-label="Nyawili Tips brand video"
              >
                <source src="/nyawili-brand-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* BIG IDEA */}
      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                <Lightbulb className="h-3.5 w-3.5" />
                Our big idea
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Clear skincare education that leads to real results
              </h2>
              <p className="mt-3 text-neutral-600">
                We simplify skincare science into practical steps you can apply immediately  -  whether you are learning for yourself or training professionally.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/academy"
                  className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
                >
                  Explore Academy
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
                >
                  View Services
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 rounded-[32px] bg-[var(--brand-yellow)]/40 blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-neutral-200 bg-white p-6 shadow-sm">
                <Image
                  src="/our-big-idea-bulb.png"
                  alt="Nyawili Tips big idea"
                  width={520}
                  height={520}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-neutral-50 border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">Trusted learning. Real support.</h2>
              <p className="mt-3 text-neutral-600">
                Our focus is clarity, consistency, and practical understanding  -  not confusion, hype, or shortcuts.
              </p>
            </div>
            <Link
              href="/academy/enroll"
              className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
            >
              Register Interest
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Testimonial
              quote="Finally understood what ingredients do and how to build a routine that makes sense. The masterclass changed how I approach skincare completely."
              name="Lucy Msuya"
              role="Class of March 2025"
            />
            <Testimonial
              quote="The structure and mentorship made learning easy and practical. I can now confidently guide my clients with science-backed knowledge."
              name="Salha Salum"
              role="Class of June 2025"
            />
            <Testimonial
              quote="Professional, clear, and supportive. I feel confident building routines for different skin types and concerns now. Best investment I made."
              name="Lightness Lazaro"
              role="Class of September 2025"
            />
            <Testimonial
              quote="From knowing nothing about skincare to being able to consult others confidently. The academy gave me skills I use every single day in my business."
              name="Hanifa Mohammed"
              role="Class of January 2026"
            />
          </div>
        </div>
      </section>

      {/* BLOG HIGHLIGHTS */}
      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">Latest from the blog</h2>
              <p className="mt-3 text-neutral-600">
                Fresh insights, ingredient clarity, and academy updates from Nyawili Tips.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
            >
              Read all blogs
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {blogHighlights.map((post) => (
              <div key={post.slug} className="rounded-3xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="relative h-40">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-xs text-neutral-500">
                    {post.category} • {post.readMinutes} min read
                  </div>
                  <div className="mt-2 text-lg font-semibold text-neutral-900">{post.title}</div>
                  <p className="mt-2 text-sm text-neutral-600">{post.excerpt}</p>
                  <div className="mt-4">
                    <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-neutral-900 hover:underline">
                      Read more
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE COURSES */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">Sample Academy Courses</h2>
              <p className="mt-3 text-neutral-600">
                A preview of the learning modules designed to build clarity, confidence, and consultation skills.
              </p>
            </div>
            <Link
              href="/academy"
              className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
            >
              View Academy
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Skincare Foundations",
                level: "Beginner",
                image: "/course 1.jpg",
                description: "Build strong fundamentals with a simple, structured routine approach.",
                highlight: "Core concepts",
              },
              {
                title: "Ingredient Mastery",
                level: "Intermediate",
                image: "/course 2.jpg",
                description: "Understand actives, labels, and how ingredients work for real results.",
                highlight: "Ingredient clarity",
              },
              {
                title: "Consultation Skills",
                level: "Professional",
                image: "/course 3.jpg",
                description: "Learn how to guide clients with confidence and a clear workflow.",
                highlight: "Client-ready",
              },
            ].map((course) => (
              <div key={course.title} className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                <div className="relative h-44">
                  <Image src={course.image} alt={course.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-neutral-500">{course.level}</div>
                    <span className="rounded-full bg-[var(--brand-yellow)] px-2.5 py-1 text-[10px] font-semibold text-black ring-1 ring-black/10">
                      {course.highlight}
                    </span>
                  </div>
                  <div className="mt-2 text-lg font-semibold">{course.title}</div>
                  <p className="mt-2 text-sm text-neutral-600">{course.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="rounded-3xl bg-[var(--brand-yellow)] p-8 sm:p-10 ring-1 ring-black/10 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-black">
                  Ready to learn skincare the right way?
                </h2>
                <p className="mt-3 text-black/80">
                  Join Nyawili Tips Academy or book a consultation  -  we will help you move from confusion to confidence.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/academy/enroll"
                    className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
                  >
                    Join Masterclass
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-neutral-50 transition"
                  >
                    Contact us
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl bg-white/70 p-6 ring-1 ring-black/10">
                <div className="text-sm font-semibold text-neutral-900">What you will get</div>
                <ul className="mt-4 space-y-3 text-sm text-neutral-800">
                  {[
                    "Skin anatomy, science, and fundamentals",
                    "Ingredient understanding and routine building",
                    "Mentorship and consultation practice",
                    "Online learning designed for real results",
                  ].map((x) => (
                    <li key={x} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-neutral-900" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-neutral-900 p-4 text-white">
                  <div className="text-xs text-white/80">WhatsApp</div>
                  <div className="mt-1 font-semibold">+255 749 408 094</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/255749408094"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-2xl ring-1 ring-black/10 hover:scale-105 transition float-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <Image src="/whatsapp.png" alt="WhatsApp" fill className="object-cover" />
      </a>
    </div>
  );
}
