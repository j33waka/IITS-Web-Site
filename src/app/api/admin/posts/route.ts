import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import { getAdminFromRequest } from "@/lib/admin-auth";

/** GET /api/admin/posts — list all posts (admin, any status) */
export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const posts = await Post.find({})
    .sort({ createdAt: -1 })
    .select("title slug status createdAt")
    .lean();

  return NextResponse.json({ posts });
}

/** POST /api/admin/posts — create a new post */
export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, slug, excerpt, coverImage, content, status } = body;

  if (!title?.trim() || !slug?.trim() || !excerpt?.trim() || !content?.trim()) {
    return NextResponse.json(
      { error: "title, slug, excerpt, and content are required." },
      { status: 400 }
    );
  }

  if (!["published", "archived"].includes(status)) {
    return NextResponse.json(
      { error: "status must be 'published' or 'archived'." },
      { status: 400 }
    );
  }

  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json(
      { error: "Slug may only contain lowercase letters, numbers, and hyphens." },
      { status: 400 }
    );
  }

  await connectDB();

  const existing = await Post.findOne({ slug });
  if (existing) {
    return NextResponse.json(
      { error: "A post with this slug already exists." },
      { status: 409 }
    );
  }

  const post = await Post.create({
    title: String(title).trim(),
    slug: String(slug).trim(),
    excerpt: String(excerpt).trim(),
    coverImage: String(coverImage ?? "").trim(),
    content: String(content).trim(),
    status,
  });

  // Purge public blog cache immediately so the new post appears without waiting
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");

  return NextResponse.json({ post }, { status: 201 });
}
