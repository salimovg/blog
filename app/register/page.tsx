"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        setError(data.message || "Xatolik yuz berdi");
      }
    } catch {
      setError("Server bilan bog'lanib bo'lmadi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border w-100 mx-auto py-5 px-5 mt-5 shadow-2xl shadow-indigo-500 flex flex-col items-center gap-5 rounded-3xl"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="rounded-2xl border w-full py-3 px-5 text-[17px]"
        placeholder="Email..."
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="rounded-2xl border w-full py-3 px-5 text-[17px]"
        placeholder="Password..."
        required
        minLength={6}
      />
      {error && <p className="text-red-500">{error}</p>}
      <button
        disabled={loading}
        className="bg-indigo-500 w-full py-4 rounded-4xl text-[17px] text-white disabled:opacity-50"
      >
        {loading ? "Yuborilmoqda..." : "Register"}
      </button>
      <Link href="/login">If you have registered, please log in.</Link>
    </form>
  );
}

export default Register;