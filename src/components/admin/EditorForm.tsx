"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Save,
  Upload,
  Loader2,
  X,
} from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function isEmptyContent(html: string): boolean {
  return !html || html === "<p></p>" || html.replace(/<[^>]*>/g, "").trim() === "";
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface PostForm {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  content: string;
}

// ─── Field wrapper ────────────────────────────────────────────────────────────

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
        {hint && (
          <span className="text-muted-foreground text-xs font-normal ml-2">{hint}</span>
        )}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Input / Textarea styles ──────────────────────────────────────────────────

const inputCls = (err?: string) =>
  `w-full bg-background border rounded-xl px-4 py-2.5 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-colors ${
    err
      ? "border-red-500"
      : "border-border hover:border-secondary/50"
  }`;

// ─── Main component ───────────────────────────────────────────────────────────

export default function EditorForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const postId = searchParams.get("id");
  const isEditing = !!postId;

  const [form, setForm] = useState<PostForm>({
    title: "",
    slug: "",
    excerpt: "",
    coverImage: "",
    content: "",
  });

  const slugTouched = useRef(false); // true once user manually edits slug
  const [preview, setPreview] = useState(false);
  const [loadingPost, setLoadingPost] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<PostForm>>({});
  const [serverError, setServerError] = useState("");

  const coverInputRef = useRef<HTMLInputElement>(null);

  // ── Load existing post when editing ────────────────────────────────────────
  useEffect(() => {
    if (!postId) return;
    (async () => {
      setLoadingPost(true);
      try {
        const res = await fetch(`/api/admin/posts/${postId}`);
        if (!res.ok) throw new Error();
        const { post } = await res.json();
        setForm({
          title: post.title ?? "",
          slug: post.slug ?? "",
          excerpt: post.excerpt ?? "",
          coverImage: post.coverImage ?? "",
          content: post.content ?? "",
        });
        slugTouched.current = true; // treat slug as locked when editing
      } catch {
        setServerError("Failed to load post. Go back and try again.");
      } finally {
        setLoadingPost(false);
      }
    })();
  }, [postId]);

  // ── Title → auto-slug ──────────────────────────────────────────────────────
  const setTitle = useCallback(
    (value: string) => {
      setForm((prev) => ({
        ...prev,
        title: value,
        slug: slugTouched.current ? prev.slug : generateSlug(value),
      }));
      setFieldErrors((e) => ({ ...e, title: undefined }));
    },
    []
  );

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const e: Partial<PostForm> = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.slug.trim()) {
      e.slug = "Slug is required.";
    } else if (!/^[a-z0-9-]+$/.test(form.slug)) {
      e.slug = "Only lowercase letters, numbers, and hyphens are allowed.";
    }
    if (!form.excerpt.trim()) {
      e.excerpt = "Excerpt is required.";
    } else if (form.excerpt.length > 500) {
      e.excerpt = "Excerpt must be 500 characters or fewer.";
    }
    if (isEmptyContent(form.content)) e.content = "Content cannot be empty.";
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Save ───────────────────────────────────────────────────────────────────
  const handleSave = async (status: "published" | "archived") => {
    if (!validate()) return;
    setSaving(true);
    setServerError("");

    try {
      const payload = { ...form, status };
      const res = isEditing
        ? await fetch(`/api/admin/posts/${postId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/admin/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      if (res.status === 409) {
        setFieldErrors((e) => ({
          ...e,
          slug: "This slug is already in use. Choose a different one.",
        }));
        return;
      }

      if (!res.ok) throw new Error();
      router.push("/admin/posts");
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // ── Cover image upload ─────────────────────────────────────────────────────
  const handleCoverUpload = async (file: File) => {
    setUploadingCover(true);
    setFieldErrors((e) => ({ ...e, coverImage: undefined }));
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setFieldErrors((e) => ({
          ...e,
          coverImage: data.error ?? "Upload failed.",
        }));
        return;
      }
      const { url } = (await res.json()) as { url: string };
      setForm((prev) => ({ ...prev, coverImage: url }));
    } catch {
      setFieldErrors((e) => ({
        ...e,
        coverImage: "Upload failed. Please try again.",
      }));
    } finally {
      setUploadingCover(false);
    }
  };

  // ── Shared action buttons (rendered twice) ─────────────────────────────────
  const ActionButtons = () => (
    <div className="flex items-center gap-2">
      {/* Preview toggle */}
      <button
        type="button"
        onClick={() => setPreview((v) => !v)}
        className={`inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-lg border transition-colors ${
          preview
            ? "border-secondary bg-secondary/10 text-secondary"
            : "border-border bg-muted text-foreground/70 hover:text-primary hover:border-secondary/50"
        }`}
      >
        {preview ? (
          <>
            <EyeOff className="w-4 h-4" />
            Editor
          </>
        ) : (
          <>
            <Eye className="w-4 h-4" />
            Preview
          </>
        )}
      </button>

      {/* Save as draft (archived) */}
      <button
        type="button"
        onClick={() => handleSave("archived")}
        disabled={saving}
        className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-lg bg-muted border border-border text-foreground/70 hover:text-primary hover:border-secondary/50 transition-colors disabled:opacity-50"
      >
        {saving ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Save className="w-4 h-4" />
        )}
        Save Draft
      </button>

      {/* Publish */}
      <button
        type="button"
        onClick={() => handleSave("published")}
        disabled={saving}
        className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/90 text-white transition-colors disabled:opacity-50 shadow-lg shadow-secondary/20"
      >
        {saving && <Loader2 className="w-4 h-4 animate-spin" />}
        Publish
      </button>
    </div>
  );

  // ── Loading state ──────────────────────────────────────────────────────────
  if (loadingPost) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-8 h-8 text-secondary animate-spin" />
      </div>
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-4xl mx-auto">
      {/* ── Custom Scrollbar Styles ── */}
      <style>{`
        .ProseMirror::-webkit-scrollbar,
        .blog-preview::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .ProseMirror::-webkit-scrollbar-track,
        .blog-preview::-webkit-scrollbar-track {
          background: transparent;
        }
        .ProseMirror::-webkit-scrollbar-thumb,
        .blog-preview::-webkit-scrollbar-thumb {
          background-color: rgba(150, 150, 150, 0.25);
          border-radius: 10px;
        }
        .ProseMirror::-webkit-scrollbar-thumb:hover,
        .blog-preview::-webkit-scrollbar-thumb:hover {
          background-color: #8b5cf6; /* Matches the vibrant aesthetic */
        }
        /* Firefox fallback */
        .ProseMirror, .blog-preview {
          scrollbar-width: thin;
          scrollbar-color: rgba(150, 150, 150, 0.25) transparent;
        }
      `}</style>

      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-7">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/posts"
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
            title="Back to posts"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-foreground">
              {isEditing ? "Edit Post" : "New Post"}
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {isEditing
                ? "Update content and re-publish."
                : "Write and publish a new blog post."}
            </p>
          </div>
        </div>
        <ActionButtons />
      </div>

      {/* Server error banner */}
      {serverError && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-accent/10 border border-accent/20 text-accent text-sm">
          {serverError}
        </div>
      )}

      {/* Form fields */}
      <div className="space-y-5">

        {/* Title */}
        <Field label="Title" required error={fieldErrors.title}>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My awesome post title"
            className={inputCls(fieldErrors.title)}
          />
        </Field>

        {/* Slug */}
        <Field label="Slug" required error={fieldErrors.slug}>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm font-mono shrink-0 select-none">
              /blog/
            </span>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                slugTouched.current = true;
                const v = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                setForm((prev) => ({ ...prev, slug: v }));
                setFieldErrors((err) => ({ ...err, slug: undefined }));
              }}
              placeholder="my-awesome-post-title"
              className={`flex-1 bg-background border rounded-xl px-4 py-2.5 text-foreground placeholder-muted-foreground text-sm font-mono focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-colors ${
                fieldErrors.slug
                  ? "border-red-500"
                  : "border-border hover:border-secondary/50"
              }`}
            />
          </div>
        </Field>

        {/* Excerpt */}
        <Field
          label="Excerpt"
          required
          hint={`${form.excerpt.length}/500`}
          error={fieldErrors.excerpt}
        >
          <textarea
            value={form.excerpt}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, excerpt: e.target.value }));
              setFieldErrors((err) => ({ ...err, excerpt: undefined }));
            }}
            rows={3}
            maxLength={500}
            placeholder="A short summary shown on the blog listing page…"
            className={`${inputCls(fieldErrors.excerpt)} resize-none`}
          />
        </Field>

        {/* Cover Image */}
        <Field label="Cover Image" error={fieldErrors.coverImage}>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.coverImage}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, coverImage: e.target.value }))
              }
              placeholder="https://… or use the upload button →"
              className="flex-1 bg-background border border-border hover:border-secondary/50 rounded-xl px-4 py-2.5 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-colors"
            />
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              disabled={uploadingCover}
              title="Upload cover image to S3 (max 2 MB)"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted border border-border hover:border-secondary/50 text-foreground/70 hover:text-primary text-sm font-medium transition-colors disabled:opacity-50 shrink-0"
            >
              {uploadingCover ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              Upload
            </button>
            {form.coverImage && (
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, coverImage: "" }))}
                title="Remove cover image"
                className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted border border-border hover:border-red-400 text-muted-foreground hover:text-red-500 text-sm font-medium transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleCoverUpload(file);
                  e.target.value = "";
                }
              }}
            />
          </div>

          {/* Cover preview thumbnail */}
          {form.coverImage && !fieldErrors.coverImage && (
            <div className="mt-2.5 w-full h-40 rounded-xl overflow-hidden border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.coverImage}
                alt="Cover preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}
        </Field>

        {/* Content / Preview */}
        <Field label="Content" required error={!preview ? fieldErrors.content : undefined}>
          {preview ? (
            /* ── Preview pane ─────────────────────────────────────────── */
            <div className="border border-border rounded-xl bg-card/60 px-6 py-5 min-h-80 overflow-y-auto max-h-[600px] blog-preview">
              {isEmptyContent(form.content) ? (
                <p className="text-muted-foreground italic text-sm">
                  Nothing to preview yet — write something in the editor first.
                </p>
              ) : (
                <div
                  className="blog-preview"
                  dangerouslySetInnerHTML={{ __html: form.content }}
                />
              )}
            </div>
          ) : (
            /* ── TipTap editor ────────────────────────────────────────── */
            <RichTextEditor
              content={form.content}
              onChange={(html) => {
                setForm((prev) => ({ ...prev, content: html }));
                setFieldErrors((err) => ({ ...err, content: undefined }));
              }}
            />
          )}
        </Field>
      </div>

      {/* Bottom action bar */}
      <div className="flex justify-end gap-2 mt-8 pt-6 border-t border-border">
        <ActionButtons />
      </div>
    </div>
  );
}