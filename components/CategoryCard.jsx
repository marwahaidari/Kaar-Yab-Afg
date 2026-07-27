import Link from "next/link";

export default function CategoryCard({ title, icon, value }) {
  return (
    <Link
      href={`/opportunities?category=${encodeURIComponent(value)}`}
      className="block rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-600 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="mb-3 text-3xl" aria-hidden="true">{icon}</div>
      <h3 className="font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
    </Link>
  );
}
