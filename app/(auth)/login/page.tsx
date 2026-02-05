import Link from "next/link"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
          Sign in
        </div>
        <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-600">
          Access your Nyawili Tips Academy dashboard and continue learning.
        </p>

        <div className="mt-6">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-neutral-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-full bg-[var(--brand-yellow)] px-3 py-1 font-semibold text-neutral-900 ring-1 ring-black/10 hover:brightness-95 transition"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
