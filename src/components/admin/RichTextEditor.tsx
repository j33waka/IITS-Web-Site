"use client";

import { useEditor, EditorContent, NodeViewWrapper, ReactNodeViewRenderer } from "@tiptap/react";
import type { NodeViewProps } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import LinkExtension from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { useRef, useState, useCallback } from "react";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Link2,
  Image as ImageIcon,
  Undo,
  Redo,
  Loader2,
  Trash2,
  RefreshCw,
} from "lucide-react";

// ─── Toolbar Button ────────────────────────────────────────────────────────────

function ToolbarBtn({
  onClick,
  active = false,
  disabled = false,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded-md transition-colors ${
        active
          ? "bg-secondary text-white"
          : "text-foreground/60 hover:text-foreground hover:bg-muted"
      } disabled:opacity-30 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}

const ICON = "w-4 h-4";

// ─── Divider ──────────────────────────────────────────────────────────────────

const Divider = () => <div className="w-px h-5 bg-border mx-1 shrink-0" />;

// ─── Custom Image Node View (delete + replace) ───────────────────────────────

function ImageNodeView({ node, deleteNode, updateAttributes }: NodeViewProps) {
  const replaceRef = useRef<HTMLInputElement>(null);
  const [replacing, setReplacing] = useState(false);

  const handleReplace = useCallback(async (file: File) => {
    setReplacing(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error();
      const { url } = (await res.json()) as { url: string };
      updateAttributes({ src: url });
    } catch {
      // silent
    } finally {
      setReplacing(false);
    }
  }, [updateAttributes]);

  return (
    <NodeViewWrapper className="relative group my-4 inline-block w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={node.attrs.src as string}
        alt={node.attrs.alt as string ?? ""}
        className="rounded-xl max-w-full block"
      />
      <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => replaceRef.current?.click()}
          disabled={replacing}
          title="Replace image"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-background/90 backdrop-blur border border-border text-foreground/80 hover:text-primary hover:border-secondary/50 text-xs font-medium shadow transition-colors"
        >
          {replacing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
          Replace
        </button>
        <button
          type="button"
          onClick={() => deleteNode()}
          title="Remove image"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-background/90 backdrop-blur border border-border text-foreground/80 hover:text-red-500 hover:border-red-300 text-xs font-medium shadow transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Remove
        </button>
      </div>
      <input
        ref={replaceRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) { handleReplace(file); e.target.value = ""; }
        }}
      />
    </NodeViewWrapper>
  );
}

const InteractiveImage = ImageExtension.extend({
  addNodeView() {
    return ReactNodeViewRenderer(ImageNodeView);
  },
});

// ─── Main component ───────────────────────────────────────────────────────────

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  content,
  onChange,
  placeholder = "Start writing your post…",
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      InteractiveImage.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: { class: "rounded-xl max-w-full my-4" },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
          class: "text-secondary underline underline-offset-2",
        },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content,
    editorProps: {
      attributes: {
        class:
          "prose-editor min-h-80 outline-none px-4 py-3 text-foreground leading-relaxed",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  // ── Image upload ────────────────────────────────────────────────────────────
  const handleImageUpload = useCallback(
    async (file: File) => {
      if (!editor) return;
      setUploading(true);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (!res.ok) throw new Error("Upload failed");
        const { url } = (await res.json()) as { url: string };
        editor.chain().focus().setImage({ src: url }).run();
      } catch {
        // silent
      } finally {
        setUploading(false);
      }
    },
    [editor]
  );

  // ── Link prompt ─────────────────────────────────────────────────────────────
  const handleSetLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href ?? "";
    const url = window.prompt("Enter URL:", prev as string);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().unsetLink().run();
    } else {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card/60 focus-within:border-secondary transition-colors">
      {/* ── Custom scrollbar styles targeting the actual scrolling div ── */}
      <style>{`
        .editor-scroll-area::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .editor-scroll-area::-webkit-scrollbar-track {
          background: transparent;
        }
        .editor-scroll-area::-webkit-scrollbar-thumb {
          background-color: rgba(150, 150, 150, 0.25);
          border-radius: 10px;
        }
        .editor-scroll-area::-webkit-scrollbar-thumb:hover {
          background-color: hsl(215 80% 55%);
        }
        .editor-scroll-area {
          scrollbar-width: thin;
          scrollbar-color: rgba(150, 150, 150, 0.25) transparent;
        }
      `}</style>

      {/* ── Toolbar ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-0.5 px-2 py-1.5 border-b border-border bg-muted/60">
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          title="Bold (Ctrl+B)"
        >
          <Bold className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          title="Italic (Ctrl+I)"
        >
          <Italic className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleStrike().run()}
          active={editor.isActive("strike")}
          title="Strikethrough"
        >
          <Strikethrough className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleCode().run()}
          active={editor.isActive("code")}
          title="Inline code"
        >
          <Code className={ICON} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive("heading", { level: 1 })}
          title="Heading 1"
        >
          <Heading1 className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive("heading", { level: 2 })}
          title="Heading 2"
        >
          <Heading2 className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive("heading", { level: 3 })}
          title="Heading 3"
        >
          <Heading3 className={ICON} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          title="Bullet list"
        >
          <List className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          title="Ordered list"
        >
          <ListOrdered className={ICON} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
          title="Blockquote"
        >
          <Quote className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Horizontal rule"
        >
          <Minus className={ICON} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn
          onClick={handleSetLink}
          active={editor.isActive("link")}
          title="Insert / edit link"
        >
          <Link2 className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          title="Upload image to S3 and insert"
        >
          {uploading ? (
            <Loader2 className={`${ICON} animate-spin`} />
          ) : (
            <ImageIcon className={ICON} />
          )}
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo (Ctrl+Z)"
        >
          <Undo className={ICON} />
        </ToolbarBtn>
        <ToolbarBtn
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo (Ctrl+Y)"
        >
          <Redo className={ICON} />
        </ToolbarBtn>
      </div>

      {/* ── Editor scroll area — THIS is the element that scrolls ───────── */}
      <div className="editor-scroll-area h-96 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            handleImageUpload(file);
            e.target.value = "";
          }
        }}
      />
    </div>
  );
}