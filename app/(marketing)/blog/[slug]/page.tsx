import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { blogPosts } from "@/lib/blog";

type Props = {
  params: { slug: string };
};

const normalizeSlug = (value: string) =>
  decodeURIComponent(value).trim().toLowerCase().replace(/\/+$/, "");

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/’/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const findPost = (rawSlug: string) => {
  const normalized = normalizeSlug(rawSlug);
  return blogPosts.find((post) => {
    if (normalizeSlug(post.slug) === normalized) return true;
    if (post.aliases?.some((alias) => normalizeSlug(alias) === normalized)) return true;
    if (toSlug(post.title) === normalized) return true;
    return false;
  });
};

export function generateMetadata({ params }: Props): Metadata {
  const post = findPost(params.slug);
  if (!post) {
    return {
      title: "Blog  -  Nyawili Tips",
    };
  }

  return {
    title: `${post.title}  -  Nyawili Tips`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = findPost(params.slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-20">
        <h1 className="text-3xl font-semibold">Post not found</h1>
        <p className="mt-3 text-neutral-600">The blog post you are looking for does not exist.</p>
        <Link href="/blog" className="mt-6 inline-flex text-sm font-semibold text-neutral-900 hover:underline">
          Back to Blog
        </Link>
      </div>
    );
  }

  const cleanText = (value: string) => {
    return value
      .replace(/^#+\s*/g, "")
      .replace(/\*\*/g, "")
      .replace(/^[-\s]+$/, "")
      .trim()
  }

  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200">
            <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
            {post.category}
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">{post.title}</h1>
          <p className="mt-4 text-base text-neutral-600">{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
            <span>By {post.author}</span>
            <span>{post.date}</span>
            <span>{post.readMinutes} min read</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <div className="relative h-64 sm:h-80 overflow-hidden rounded-3xl border border-neutral-200">
          <Image src={post.image} alt={post.title} fill className="object-cover" />
        </div>

        <article className="prose prose-neutral max-w-none mt-10">
          {post.blocks.map((block, idx) => {
            if (block.type === "h2") {
              const text = cleanText(block.text)
              if (!text) return null
              if (text.startsWith("* ")) {
                return (
                  <ul key={`${text}-${idx}`}>
                    <li>{text.replace(/^\* /, "")}</li>
                  </ul>
                )
              }
              return <h2 key={`${text}-${idx}`}>{text}</h2>
            }
            if (block.type === "h3") {
              const text = cleanText(block.text)
              if (!text) return null
              if (text.startsWith("* ")) {
                return (
                  <ul key={`${text}-${idx}`}>
                    <li>{text.replace(/^\* /, "")}</li>
                  </ul>
                )
              }
              return <h3 key={`${text}-${idx}`}>{text}</h3>
            }
            if (block.type === "ul") {
              return (
                <ul key={`ul-${idx}`}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            }
            return <p key={`${block.text}-${idx}`}>{block.text}</p>
          })}
        </article>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
          >
            Back to Blog
          </Link>
          <Link
            href="/academy"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
          >
            Explore Academy
          </Link>
        </div>
      </section>
    </div>
  );
}
