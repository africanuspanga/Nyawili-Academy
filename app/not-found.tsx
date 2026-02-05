import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-20 text-center">
        <div className="text-xs text-neutral-500">404</div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-4 text-neutral-600">
          The page you are looking for does not exist. Choose where you want to go next.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
          >
            Go to Home
          </Link>
          <Link
            href="/academy"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
          >
            Go to Academy
          </Link>
        </div>
      </div>
    </div>
  )
}
