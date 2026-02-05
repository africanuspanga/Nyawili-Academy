import Link from "next/link";
import { CourseForm } from "../course-form";

export default function NewCoursePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link
          href="/teach/courses"
          className="text-sm text-neutral-600 hover:text-neutral-900"
        >
          ← Back to Courses
        </Link>
        <h1 className="text-2xl font-semibold mt-4">Create New Course</h1>
        <p className="text-neutral-600 mt-1">
          Start by creating the course outline. You can add lessons later.
        </p>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-8">
        <CourseForm />
      </div>
    </div>
  );
}
