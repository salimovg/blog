import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PostSchema } from "@/models/post";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { message: "Avval tizimga kiring" },
      { status: 401 },
    );
  }

  const { title, content } = await req.json();
  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json(
      { message: "Sarlavha va matn kerak" },
      { status: 400 },
    );
  }

  await connectDB();
  const post = await PostSchema.create({
    title,
    text: content,
    author: user._id,
  });

  return NextResponse.json(post, { status: 201 });
}
