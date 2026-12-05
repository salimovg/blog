"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const Post = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.message || "Xatolik yuz berdi");
    }
    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-4 rounded-xl border p-6"
    >
      <h1 className="text-2xl font-bold">Maqola yaratish</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Sarlavha"
        required
        className="rounded-lg border p-3"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Maqola matni"
        required
        rows={8}
        className="rounded-lg border p-3"
      />

      {error && <p className="text-red-600">{error}</p>}

      <button
        disabled={loading}
        className="rounded-lg bg-indigo-500 p-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Yuborilmoqda..." : "Maqolani qo'shish"}
      </button>
    </form>
  );
};

export default Post;