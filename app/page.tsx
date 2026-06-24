import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-10 text-center">
      <h1 className="text-red-800 text-5xl font-extrabold mb-4 tracking-tight">
        Lahore Central Blood System
      </h1>
      <h2 className="text-gray-700 text-2xl mb-8 font-medium">
        Smart Healthcare Blood Coordination Platform
      </h2>
      <p className="max-w-3xl text-lg text-gray-600 leading-relaxed mb-10">
        This platform securely manages blood donor registration, donation
        centers, centralized blood inventory, hospital blood requests, and
        healthcare analytics across the region.
      </p>
      <Link
        href="/login"
        className="px-8 py-4 bg-red-800 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-red-900 hover:shadow-xl transition-all"
      >
        Admin Portal Login
      </Link>
    </div>
  );
}
