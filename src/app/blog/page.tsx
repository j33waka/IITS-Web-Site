import { Metadata } from "next";
import Link from "next/link";
import FloatingBackground from "@/components/landing/FloatingBackground";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import { Calendar, ArrowRight, ArrowLeft, BookOpen } from "lucide-react";

export const revalidate = 60; // Re-validate every 60 s

export const metadata: Metadata = {
  title: "Blog | Innovior Kids' Tech Academy",
  description:
    "News, guides, and inspiration from the Innovior team — helping parents and kids explore technology together.",
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface BlogCard {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  createdAt: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

async function getPublishedPosts(): Promise<BlogCard[]> {
  await connectDB();

  const posts = await Post.find({ status: "published" })
    .sort({ createdAt: -1 })
    .select("title slug excerpt coverImage createdAt")
    .lean();

  return posts.map((p) => ({
    _id: String(p._id),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    coverImage: p.coverImage ?? "",
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : String(p.createdAt),
  }));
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

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />

        {/* HERO (Updated to match IT Courses Page) */}
        <div className="pt-32 pb-16 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-semibold text-sm mb-10 transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>

            <div className="flex items-center gap-5 mb-4">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center border-2 border-accent/20">
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
              <div>
                <span className="text-accent text-sm font-bold uppercase tracking-widest block mb-1 bg-accent/10 px-3 py-0.5 rounded-full w-fit">
                  Our Blog
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
                  Stories, Tips & Tech Inspiration
                </h1>
              </div>
            </div>

            <p className="text-muted-foreground font-semibold mt-4 ml-[84px] max-w-2xl">
              News, guides, and ideas from the Innovior team — helping parents and kids explore technology together.
            </p>
          </div>
        </div>

        {/* Posts grid */}
        <section className="pb-24">
          <div className="container mx-auto px-6 max-w-7xl">
            {posts.length === 0 ? (
              <div className="text-center py-24 bg-card border-2 border-dashed border-border rounded-3xl">
                <p className="text-muted-foreground text-lg font-medium">
                  No posts published yet — check back soon!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>

        <FooterCTA />
      </div>
    </div>
  );
}

// ─── Card component ────────────────────────────────────────────────────────────

function BlogCard({ post }: { post: BlogCard }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex flex-col h-full bg-card rounded-3xl border-2 border-primary/10 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
    >
      {/* Top image section */}
      <div className="relative h-64 overflow-hidden flex-shrink-0 bg-muted">
        {/* Gradient overlay fading into the white card */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card z-10" />

        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-secondary/20 to-primary/20 transition-transform duration-700 group-hover:scale-105">
            <span className="text-6xl">📝</span>
          </div>
        )}

        {/* Glassmorphism Date Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white/60 rounded-full px-3 py-1.5 shadow-sm">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-black uppercase tracking-widest text-primary">
            {formatDate(post.createdAt)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pt-2 flex flex-col flex-1 bg-card">
        {/* Title */}
        <h2 className="text-xl lg:text-2xl font-heading font-black text-primary mb-3 leading-snug group-hover:text-secondary transition-colors line-clamp-2">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-5" />

        {/* Read More Footer */}
        <div className="flex items-center justify-between mt-auto">
          <span className="inline-flex items-center gap-2 text-sm font-black text-secondary group-hover:translate-x-1 transition-transform">
            Read Article <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}