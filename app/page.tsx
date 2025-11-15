"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();

  if (session) {
    return (
      <main className="p-10 space-y-4">
        <h1 className="text-2xl font-bold">
          Welcome, {session.user?.name} 👋
        </h1>
        <div className="space-x-4">
          <Link
            href="/ad"
            className="inline-block rounded bg-blue-500 text-white px-4 py-2 hover:bg-blue-600 transition-colors"
          >
            Go to Ad Genie 🪄
          </Link>
          <button
            onClick={() => signOut()}
            className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300 transition-colors"
          >
            Sign out
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">Sign in with Google</h1>
      <button
        onClick={() => signIn("google")}
        className="rounded bg-blue-500 text-white px-4 py-2 hover:bg-blue-600 transition-colors"
      >
        Sign In
      </button>
      <div className="mt-6">
        <p className="text-gray-600 mb-2">Or try Ad Genie without signing in:</p>
        <Link
          href="/ad"
          className="inline-block rounded bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition-colors"
        >
          Try Ad Genie 🪄
        </Link>
      </div>
    </main>
  );
}
