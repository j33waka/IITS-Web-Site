"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Pencil,
  Trash2,
  Archive,
  Eye,
  Loader2,
  RefreshCw,
  PlusCircle,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Post {
  _id: string;
  title: string;
  slug: string;
  status: "published" | "archived";
  createdAt: string;
}

export default function PostsTable() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/posts");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPosts(data.posts);
    } catch {
      setError("Failed to load posts. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  async function handleToggleStatus(post: Post) {
    const newStatus = post.status === "published" ? "archived" : "published";
    setActionLoading(`status-${post._id}`);
    try {
      const res = await fetch(`/api/admin/posts/${post._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error();
      setPosts((prev) =>
        prev.map((p) => (p._id === post._id ? { ...p, status: newStatus } : p))
      );
    } catch {
      // Silent — consider adding a toast in Step 4
    } finally {
      setActionLoading(null);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget._id;
    setActionLoading(`delete-${id}`);
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setPosts((prev) => prev.filter((p) => p._id !== id));
      setDeleteTarget(null);
    } catch {
      // Silent — consider adding a toast in Step 4
    } finally {
      setActionLoading(null);
    }
  }

  // ── Loading state ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-8 h-8 text-secondary animate-spin" />
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <p className="text-muted-foreground text-sm">{error}</p>
        <button
          onClick={fetchPosts}
          className="flex items-center gap-2 text-sm text-secondary hover:text-secondary/80 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  // ── Empty state ───────────────────────────────────────────────────────────
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 border border-dashed border-border rounded-xl">
        <p className="text-muted-foreground text-sm">No posts yet.</p>
        <Link
          href="/admin/editor"
          className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          Create your first post
        </Link>
      </div>
    );
  }

  // ── Table ─────────────────────────────────────────────────────────────────
  return (
    <>
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-150">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="text-left px-5 py-3.5 text-muted-foreground font-medium text-xs uppercase tracking-wider">
                  Title
                </th>
                <th className="text-left px-5 py-3.5 text-muted-foreground font-medium text-xs uppercase tracking-wider w-32">
                  Status
                </th>
                <th className="text-left px-5 py-3.5 text-muted-foreground font-medium text-xs uppercase tracking-wider w-36">
                  Date
                </th>
                <th className="text-right px-5 py-3.5 text-muted-foreground font-medium text-xs uppercase tracking-wider w-36">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {posts.map((post) => (
                <tr
                  key={post._id}
                  className="bg-card/60 hover:bg-muted/40 transition-colors group"
                >
                  {/* Title + Slug */}
                  <td className="px-5 py-4">
                    <p className="text-foreground font-medium line-clamp-1 group-hover:text-secondary transition-colors">
                      {post.title}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5 font-mono">
                      /{post.slug}
                    </p>
                  </td>

                  {/* Status badge */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        post.status === "published"
                          ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20"
                          : "bg-muted text-muted-foreground ring-1 ring-border"
                      }`}
                    >
                      {post.status === "published" ? "Published" : "Archived"}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 text-muted-foreground text-xs tabular-nums">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      {/* Edit */}
                      <Link
                        href={`/admin/editor?id=${post._id}`}
                        title="Edit post"
                        className="p-2 rounded-lg text-muted-foreground hover:text-secondary hover:bg-secondary/10 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>

                      {/* Archive / Publish toggle */}
                      <button
                        onClick={() => handleToggleStatus(post)}
                        disabled={!!actionLoading}
                        title={
                          post.status === "published"
                            ? "Archive post"
                            : "Publish post"
                        }
                        className="p-2 rounded-lg text-muted-foreground hover:text-yellow-600 hover:bg-yellow-500/10 transition-colors disabled:opacity-40"
                      >
                        {actionLoading === `status-${post._id}` ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : post.status === "published" ? (
                          <Archive className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => setDeleteTarget(post)}
                        disabled={!!actionLoading}
                        title="Delete post"
                        className="p-2 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer row */}
        <div className="bg-muted border-t border-border px-5 py-3">
          <p className="text-muted-foreground text-xs">
            {posts.length} post{posts.length !== 1 ? "s" : ""} total ·{" "}
            {posts.filter((p) => p.status === "published").length} published ·{" "}
            {posts.filter((p) => p.status === "archived").length} archived
          </p>
        </div>
      </div>

      {/* ── Delete Confirmation Dialog ─────────────────────────────────── */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete this post?
            </AlertDialogTitle>
            <AlertDialogDescription>
              You are about to permanently delete{" "}
              <span className="text-foreground font-medium">
                &ldquo;{deleteTarget?.title}&rdquo;
              </span>
              . This will remove it from the database and it cannot be
              recovered. Are you sure?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={!!actionLoading}
              className="bg-red-600 hover:bg-red-700 text-white border-0"
            >
              {actionLoading?.startsWith("delete") ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Deleting…
                </>
              ) : (
                "Yes, delete it"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
