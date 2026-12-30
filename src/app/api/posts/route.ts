import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

/**
 * GET /api/posts — public endpoint, returns only published posts.
 * Used by the /blog listing page for ISR revalidation.
 */
export async function GET() {
  await connectDB();

  const posts = await Post.find({ status: "published" })
    .sort({ createdAt: -1 })
    .select("title slug excerpt coverImage createdAt")
    .lean();

  const serialized = posts.map((p) => ({
    _id: String(p._id),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    coverImage: p.coverImage ?? "",
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : String(p.createdAt),
  }));

  return NextResponse.json({ posts: serialized });
}
