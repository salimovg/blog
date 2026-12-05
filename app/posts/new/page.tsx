import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import PostForm from "@/components/PostForm";

async function PostContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return <PostForm />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-6">Yuklanmoqda...</p>}>
      <PostContent />
    </Suspense>
  );
}