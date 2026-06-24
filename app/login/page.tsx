"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email, password }),
    });

    if (res.ok) {
      toast.success("Login successful");
      router.push("/admin");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl w-full max-w-md shadow-xl border-t-8 border-red-800"
      >
        <h1 className="text-center text-red-800 text-3xl font-bold mb-8">
          Admin Access
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-4 mb-4 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-red-800 transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-4 mb-8 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-red-800 transition"
        />
        <button
          type="submit"
          className="w-full py-4 bg-red-800 text-white rounded-lg text-lg font-bold hover:bg-red-900 transition shadow-md"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
