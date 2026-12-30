"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  PlusCircle,
  LogOut,
  LayoutDashboard,
  Menu,
  Loader2,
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import FloatingBackground from "@/components/landing/FloatingBackground";

const navItems = [
  { label: "All Posts", href: "/admin/posts", icon: FileText },
  { label: "New Post", href: "/admin/editor", icon: PlusCircle },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <aside className="w-64 bg-card/95 backdrop-blur-xl border-r border-border flex flex-col h-full shadow-xl shadow-primary/5">
      {/* Brand */}
      <div className="p-5 border-b border-border flex items-center gap-3">
        <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-secondary/30">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-heading font-black text-sm leading-tight text-primary">
            Innovi<span className="text-accent">o</span>r.IITS CMS
          </p>
          <p className="text-muted-foreground text-xs">Blog Management</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider px-3 pt-3 pb-2">
          Content
        </p>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-secondary/10 text-secondary border border-secondary/20 shadow-sm"
                  : "text-foreground/70 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground/60 hover:text-accent hover:bg-accent/10 transition-all duration-200">
              <LogOut className="w-4 h-4 shrink-0" />
              Sign Out
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Sign out?</AlertDialogTitle>
              <AlertDialogDescription>
                You will be redirected to the login page. Your session will be
                cleared immediately.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleLogout}
                disabled={loggingOut}
                className="bg-accent hover:bg-accent/90 text-accent-foreground border-0"
              >
                {loggingOut ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Signing out…
                  </>
                ) : (
                  "Yes, sign out"
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </aside>
  );

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Same floating background as the main public site */}
      <FloatingBackground />

      <div className="relative z-10 flex min-h-screen">
        {/* Desktop Sidebar — fixed */}
        <div className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-64 z-30">
          {sidebarContent}
        </div>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 w-64 z-50 flex flex-col">
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Main content area */}
        <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
          {/* Mobile top bar */}
          <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-card/95 backdrop-blur-xl border-b border-border shadow-sm">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 text-muted-foreground hover:text-primary rounded-xl hover:bg-primary/5 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="font-heading font-black text-sm text-foreground">
              Innovi<span className="text-accent">o</span>r CMS
            </p>
            <div className="w-8" />
          </header>

          {/* Page content */}
          <main className="flex-1 p-5 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
