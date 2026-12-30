import AdminShell from "@/components/admin/AdminShell";

/**
 * (cms) route group layout — only wraps authenticated admin pages.
 * The login page at /admin/login is intentionally outside this group
 * so it renders without the sidebar shell.
 */
export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
