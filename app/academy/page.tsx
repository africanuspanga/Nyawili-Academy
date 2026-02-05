import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  FlaskConical,
  Target,
  Users,
  Video,
  CheckCircle2,
  Clock,
  BookOpen,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Nyawili Tips Academy  -  Learn Skincare Professionally",
  description: "Learn skincare from the fundamentals to professional consultation skills  -  online, structured, and mentorship-guided.",
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
      {children}
    </span>
  );
}

function Card({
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
          <p className="mt-2 text-sm text-neutral-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function AcademyLanding() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--brand-yellow)] blur-3xl opacity-70" />
          <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-neutral-200 blur-3xl opacity-60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-wrap gap-2">
            <Pill>100% Online</Pill>
            <Pill>Mentorship</Pill>
            <Pill>Consultation Skills</Pill>
            <Pill>Ingredients • Science • Fundamentals</Pill>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Image
                src="/new nyawiliacademy logo.png"
                alt="Nyawili Tips Academy"
                width={440}
                height={180}
                className="h-32 w-auto"
                priority
              />
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
                Nyawili Tips Academy
              </h1>
              <p className="mt-4 text-base sm:text-lg text-neutral-700 max-w-xl">
                A structured skincare learning experience designed to build real confidence  -  from skin anatomy and ingredients to professional consultation skills.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/academy/enroll"
                  className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                >
                  Join Masterclass
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
                >
                  Ask a question
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                  <div className="text-2xl font-semibold tracking-tight">Core</div>
                  <div className="mt-1 text-sm text-neutral-600">Foundations that actually stick</div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                  <div className="text-2xl font-semibold tracking-tight">Clarity</div>
                  <div className="mt-1 text-sm text-neutral-600">Ingredients and routines explained</div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                  <div className="text-2xl font-semibold tracking-tight">Practice</div>
                  <div className="mt-1 text-sm text-neutral-600">Mentorship + consultation skills</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Skincare Masterclass</div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight">What you will learn</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-yellow)] ring-1 ring-black/10">
                    <GraduationCap className="h-6 w-6 text-neutral-900" />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    "Skin anatomy and how skin works",
                    "Skincare & skin health science",
                    "Skincare fundamentals (routine building)",
                    "Understanding skincare ingredients",
                    "Internal learning modules",
                    "Mentorship and guidance",
                    "Skin consultation skills",
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-3 rounded-2xl bg-neutral-50 p-4 ring-1 ring-neutral-200">
                      <div className="mt-1 h-3 w-3 rounded-full bg-neutral-900" />
                      <div className="text-sm text-neutral-800">{t}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl bg-neutral-900 p-5 text-white">
                  <div className="text-xs text-white/80">Contact / WhatsApp</div>
                  <div className="mt-1 text-lg font-semibold">+255 749 408 094</div>
                  <div className="mt-2 text-xs text-white/70">
                    Register interest and we will share schedule + next intake details.
                  </div>
                </div>
              </div>

              <div className="relative h-28">
                <Image
                  src="/images to be used 3.jpg"
                  alt="Academy class"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/70 via-neutral-900/30 to-neutral-900/70" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { src: "/images to be used 2.jpg", alt: "Skincare training session" },
            { src: "/images to be used 4.jpg", alt: "Learning materials" },
            { src: "/images to be used.jpg", alt: "Academy community" },
          ].map((img) => (
            <div key={img.src} className="relative h-56 overflow-hidden rounded-3xl border border-neutral-200">
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Learning format built for real progress</h2>
              <p className="mt-3 text-neutral-600">
                A clear structure, guided practice, and mentorship support  -  so you can move from learning to confident consultation.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "Weekly live sessions", icon: Clock },
                  { title: "Practical assignments", icon: CheckCircle2 },
                  { title: "Resource library", icon: BookOpen },
                  { title: "Mentorship support", icon: Sparkles },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-neutral-200">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-yellow)] ring-1 ring-black/10">
                      <item.icon className="h-4 w-4 text-neutral-900" />
                    </div>
                    <div className="text-sm font-medium text-neutral-900">{item.title}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
              <div className="relative h-72">
                <Image src="/more images 5.jpg" alt="Academy learning format" fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="text-sm font-semibold">Outcome focused</div>
                <p className="mt-2 text-sm text-neutral-600">
                  You will understand skin science, ingredients, and consultation workflow with clarity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-8 pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Sample Courses</h2>
            <p className="mt-2 text-sm text-neutral-600">
              A glimpse of the type of learning modules available in the academy.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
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
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Designed for beginners and professionals</h2>
          <p className="mt-3 text-neutral-600">
            Whether you are learning for yourself or preparing to consult others, the academy provides structured learning + mentorship support.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Card
            title="Beginner-friendly"
            desc="Start from fundamentals and build confidence step-by-step."
            icon={Target}
          />
          <Card
            title="Science-led"
            desc="Clear, practical learning rooted in skin health and anatomy."
            icon={FlaskConical}
          />
          <Card
            title="Consultation-ready"
            desc="Learn how to evaluate and guide routine decisions responsibly."
            icon={Users}
          />
        </div>

        <div className="mt-12 rounded-3xl bg-[var(--brand-yellow)] p-8 ring-1 ring-black/10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-black">Ready to join?</h3>
              <p className="mt-2 text-black/80">Register interest and we will contact you with the full enrollment process.</p>
            </div>
            <Link
              href="/academy/enroll"
              className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
            >
              Register Interest
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-black/70">
            <Video className="h-4 w-4" />
            Live sessions, guided practice, and mentorship support.
          </div>
        </div>
      </section>
    </div>
  );
}
