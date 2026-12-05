import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { PostSchema } from "@/models/post";

type PostItem = {
  _id: { toString(): string };
  title: string;
  createdAt: Date;
  author?: { username?: string } | null;
};

async function PostList() {
  await connection();
  await connectDB();

  const posts = (await PostSchema.find()
    .populate("author", "username")
    .sort({ createdAt: -1 })
    .lean()) as unknown as PostItem[];

  if (posts.length === 0) {
    return <p className="p-6">Hozircha maqolalar yo'q.</p>;
  }

  return (
    <div className="flex flex-wrap gap-6 p-6">
      {posts.map((post) => (
        <Link
          key={post._id.toString()}
          href={`/posts/${post._id.toString()}`}
          className="w-full max-w-xl rounded-xl border p-6 hover:shadow"
        >
          <h2 className="text-xl font-bold">{post.title}</h2>
          <p className="text-gray-500">
            Muallif: {post.author?.username ?? "Noma'lum"}
          </p>
          <p>
            - {new Date(post.createdAt).toLocaleDateString("ru-RU")}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<p className="p-6">Yuklanmoqda...</p>}>
      <PostList />
    </Suspense>
  );
}