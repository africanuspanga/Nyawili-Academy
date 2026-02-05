import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog  -  Nyawili Tips",
  description: "Skincare tips, ingredient education, and academy updates.",
};

export default function BlogPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="relative overflow-hidden rounded-[32px] border border-neutral-200 bg-white px-6 py-10 sm:px-10">
            <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[var(--brand-yellow)]/40 blur-3xl" />
            <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-[var(--brand-yellow)]/30 blur-3xl" />
            <div className="relative max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
                Blog
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900">
                Tips, guidance, and academy updates.
              </h1>
              <p className="mt-4 text-lg text-neutral-600">
                We publish simple, science-backed skincare education and updates from Nyawili Tips Academy.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-neutral-600">
                <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 ring-1 ring-neutral-200">
                  Skincare education
                </span>
                <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 ring-1 ring-neutral-200">
                  Ingredients
                </span>
                <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 ring-1 ring-neutral-200">
                  Academy updates
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div key={post.slug} className="group rounded-3xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="relative h-48">
                <Image src={post.image} alt={post.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span>{post.category}</span>
                  <span>{post.readMinutes} min read</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-neutral-900">{post.title}</h2>
                <p className="mt-2 text-sm text-neutral-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-neutral-500">By {post.author}</div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center justify-center rounded-xl bg-[var(--brand-yellow)] px-3 py-2 text-xs font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                  >
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
