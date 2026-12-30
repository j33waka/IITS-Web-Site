import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import { getAdminFromRequest } from "@/lib/admin-auth";

type RouteContext = { params: Promise<{ id: string }> };

/** GET /api/admin/posts/[id] — fetch a single post for editing */
export async function GET(req: NextRequest, { params }: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await connectDB();

  const post = await Post.findById(id).lean();
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ post });
}

/** PUT /api/admin/posts/[id] — update all fields of an existing post */
export async function PUT(req: NextRequest, { params }: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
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

  // Slug uniqueness check — exclude the current post
  const existing = await Post.findOne({ slug, _id: { $ne: id } });
  if (existing) {
    return NextResponse.json(
      { error: "A post with this slug already exists." },
      { status: 409 }
    );
  }

  const post = await Post.findByIdAndUpdate(
    id,
    {
      title: String(title).trim(),
      slug: String(slug).trim(),
      excerpt: String(excerpt).trim(),
      coverImage: String(coverImage ?? "").trim(),
      content: String(content).trim(),
      status,
    },
    { new: true }
  );

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  // Purge public blog cache immediately
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");

  return NextResponse.json({ post });
}

/** PATCH /api/admin/posts/[id] — toggle status (published ↔ archived) */
export async function PATCH(req: NextRequest, { params }: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { status } = body;

  if (!status || !["published", "archived"].includes(status)) {
    return NextResponse.json(
      { error: "Invalid status. Must be 'published' or 'archived'." },
      { status: 400 }
    );
  }

  await connectDB();

  const post = await Post.findByIdAndUpdate(id, { status }, { new: true });
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  // Purge public blog cache immediately
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");

  return NextResponse.json({ post });
}

/** DELETE /api/admin/posts/[id] — permanently remove a post */
export async function DELETE(req: NextRequest, { params }: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await connectDB();

  const post = await Post.findByIdAndDelete(id);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  // Purge public blog cache immediately
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");

  return NextResponse.json({ success: true });
}
