import Link from "next/link";
import { PlusCircle } from "lucide-react";
import PostsTable from "@/components/admin/PostsTable";

export const metadata = {
  title: "Blog Posts | Innovior CMS",
};

export default function AdminPostsPage() {
  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-xl font-bold text-foreground">Blog Posts</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Manage your published and archived posts.
          </p>
        </div>
        <Link
          href="/admin/editor"
          className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-lg shadow-secondary/20"
        >
          <PlusCircle className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {/* Interactive posts table (client component) */}
      <PostsTable />
    </div>
  );
}
