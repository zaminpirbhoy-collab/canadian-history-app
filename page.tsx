import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        
        <div className="h-px w-16 bg-blue-700 mx-auto mb-6" />

        <p className="text-sm uppercase tracking-widest text-blue-700">
          Learning App
        </p>

        <h1 className="mt-4 text-5xl font-semibold leading-tight">
          Learn History & Subjects in a Simple Way
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          A clean learning platform for students. No distractions. Just focused lessons.
        </p>

        <div className="mt-10">
          <Link
            href="/lesson"
            className="border border-blue-700 px-6 py-3 text-sm uppercase tracking-wider text-blue-700 hover:bg-blue-700 hover:text-white transition"
          >
            Take Lesson
          </Link>
        </div>

      </div>
    </main>
  );
}
