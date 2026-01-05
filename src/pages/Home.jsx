import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-2xl border bg-gradient-to-r from-blue-50 to-indigo-50 p-8 md:p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
          Library Management System
        </h1>
        <p className="mt-2 text-gray-700 max-w-2xl">
          Search, borrow, and manage books with a clean and simple interface.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to="/books"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
          >
            Browse Books
          </Link>
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-50 text-sm"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      {/* Quick actions */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: "Browse Catalog", desc: "Find titles by author, category, or ISBN.", to: "/books", emoji: "🔎" },
          { title: "Issue & Return", desc: "Manage your loans easily.", to: "/dashboard", emoji: "📥" },
          { title: "Create Account", desc: "Save favorites and history.", to: "/register", emoji: "✨" },
        ].map((c, i) => (
          <Link
            key={i}
            to={c.to}
            className="rounded-xl border bg-white p-5 hover:shadow-md transition"
          >
            <div className="text-2xl">{c.emoji}</div>
            <div className="mt-2 font-semibold">{c.title}</div>
            <div className="text-sm text-gray-600">{c.desc}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
