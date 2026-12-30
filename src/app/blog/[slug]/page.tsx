import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import FloatingBackground from "@/components/landing/FloatingBackground";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

export const revalidate = 60; // Re-validate every 60 s
export const dynamicParams = true; // Allow new slugs without a rebuild

// ─── Types ────────────────────────────────────────────────────────────────────

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  content: string;
  createdAt: string;
}

type PageProps = { params: Promise<{ slug: string }> };

// ─── Data ─────────────────────────────────────────────────────────────────────

async function getPost(slug: string): Promise<BlogPost | null> {
  await connectDB();

  const post = await Post.findOne({ slug, status: "published" }).lean();
  if (!post) return null;

  return {
    _id: String(post._id),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    coverImage: post.coverImage ?? "",
    content: post.content,
    createdAt:
      post.createdAt instanceof Date
        ? post.createdAt.toISOString()
        : String(post.createdAt),
  };
}

// ─── Pre-generate known slugs at build time ────────────────────────────────────

export async function generateStaticParams() {
  try {
    await connectDB();
    const posts = await Post.find({ status: "published" })
      .select("slug")
      .lean();
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post Not Found | Innovior Blog" };
  }

  return {
    title: `${post.title} | Innovior Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
      type: "article",
    },
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />

        {/* Cover image */}
        {post.coverImage && (
          <div className="w-full pt-16 md:pt-20">
            <div className="relative w-full max-h-96 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent" />
            </div>
          </div>
        )}

        {/* Article */}
        <article
          className={`container mx-auto px-6 max-w-3xl ${
            post.coverImage ? "pt-10" : "pt-32"
          } pb-24`}
        >
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Blog
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(post.createdAt)}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black text-foreground leading-tight mb-6">
            {post.title}
          </h1>

          {/* Excerpt lead */}
          {/* <p className="text-lg text-muted-foreground leading-relaxed mb-10 border-l-4 border-secondary pl-4 italic">
            {post.excerpt}
          </p> */}

          {/* Divider */}
          <hr className="border-border mb-10" />

          {/* TipTap-generated HTML — admin content only, not user-supplied */}
          <div
            className="prose prose-slate max-w-none
              prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground
              prose-p:text-foreground/80 prose-p:leading-relaxed
              prose-a:text-secondary prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-strong:font-bold
              prose-blockquote:border-secondary prose-blockquote:text-muted-foreground
              prose-code:bg-muted prose-code:text-secondary prose-code:rounded prose-code:px-1 prose-code:py-0.5 prose-code:text-sm
              prose-pre:bg-slate-900 prose-pre:text-slate-100
              prose-img:rounded-xl prose-img:shadow-lg
              prose-hr:border-border
              prose-li:text-foreground/80"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        <FooterCTA />
      </div>
    </div>
  );
}
