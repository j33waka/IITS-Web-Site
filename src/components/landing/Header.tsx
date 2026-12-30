"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, GraduationCap, Bot, Cog, Radio, Monitor, Users, HelpCircle, Phone } from "lucide-react";

const navItems = [
  {
    label: "Programs",
    href: "/programs",
    homeHref: "/#programs",
    hasDropdown: true,
    dropdown: [
      // Updated hrefs to properly anchor/scroll to the landing page sections
      { label: "Spark Juniors", sub: "Ages 4–8 · Beginner", href: "/#spark-juniors", icon: Bot, color: "text-primary", bg: "bg-primary/10" },
      { label: "Spark Bots", sub: "Ages 9–13 · Intermediate", href: "/#spark-bots", icon: Cog, color: "text-secondary", bg: "bg-secondary/10" },
      { label: "Spark Masters", sub: "Ages 14–17 · Advanced", href: "/#spark-masters", icon: Radio, color: "text-accent", bg: "bg-accent/10" },
      { label: "IT Courses", sub: "Professional Track", href: "/#it-courses", icon: Monitor, color: "text-secondary", bg: "bg-secondary/10" },
      { label: "View All Programs", sub: "Compare all tracks", href: "/programs", icon: GraduationCap, color: "text-primary", bg: "bg-primary/5" },
    ],
  },
  {
    label: "IT Courses",
    href: "/it-courses",
    homeHref: "/it-courses",
    hasDropdown: false, // Removed the dropdown completely
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    homeHref: "/#how-it-works",
    hasDropdown: false,
  },
  {
    label: "Mentors",
    href: "/#mentors",
    homeHref: "/#mentors",
    hasDropdown: false,
  },
  {
    label: "Why Us",
    href: "/#why-us",
    homeHref: "/#why-us",
    hasDropdown: false,
  },
  {
    label: "FAQ",
    href: "/#faq",
    homeHref: "/#faq",
    hasDropdown: false,
  },
  {
    label: "Blog",
    href: "/blog",
    homeHref: "/blog",
    hasDropdown: false,
  },
  {
    label: "Contact",
    href: "/contact",
    homeHref: "/contact",
    hasDropdown: false,
  },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const getHref = (item: typeof navItems[0]) => isHome ? item.homeHref : item.href;

  // Smarter smooth scroll handler
  const handleScroll = (e: React.MouseEvent, targetHref: string) => {
    const hash = targetHref.includes("#") ? targetHref.split("#")[1] : null;
    
    // Normalize the path to accurately check if we are already on the target page
    const rawPath = targetHref.split("#")[0];
    const targetPath = rawPath === "" ? "/" : rawPath;
    
    const isCurrentPage = pathname === targetPath;

    if (isCurrentPage && hash) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", `#${hash}`);
      }
      setMobileOpen(false);
      setActiveDropdown(null);
    } else {
      // If we are on a different page, just let the normal Next.js Link route us there!
      setMobileOpen(false);
      setActiveDropdown(null);
    }
  };

  const isActiveSection = (item: typeof navItems[0]) => {
    if (item.href === "/contact" && pathname === "/contact") return true;
    if (item.href === "/programs" && pathname === "/programs") return true;
    if (item.href === "/it-courses" && pathname === "/it-courses") return true;
    if (item.href === "/blog" && pathname.startsWith("/blog")) return true;
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-primary/5 border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between py-4 px-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-heading font-black text-primary tracking-tight transition-transform duration-300 group-hover:scale-105">
              Innovi<span className="text-accent">o</span>r
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav ref={dropdownRef} className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-200
                                ${isActiveSection(item)
                                  ? "text-secondary bg-secondary/10"
                                  : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                                }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${activeDropdown === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                ) : (
                  <Link
                    href={getHref(item)}
                    onClick={(e) => handleScroll(e, getHref(item))}
                    className={`px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-200 block
                                ${isActiveSection(item)
                                  ? "text-secondary bg-secondary/10"
                                  : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                                }`}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown panel - Added z-[60] to prevent clipping behind page content */}
                {item.hasDropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl shadow-primary/10 overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-[60]">
                    <div className="p-2">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={(e) => handleScroll(e, sub.href)}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-all duration-200 group"
                        >
                          <div className={`w-9 h-9 rounded-xl ${sub.bg} flex items-center justify-center flex-shrink-0`}>
                            <sub.icon className={`w-4 h-4 ${sub.color}`} />
                          </div>
                          <div>
                            <p className={`font-bold text-sm ${sub.color} leading-tight`}>{sub.label}</p>
                            <p className="text-xs text-muted-foreground font-medium">{sub.sub}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold px-5 py-2.5 rounded-full btn-jelly text-sm"
            >
              <Phone size={14} />
              Join a Class
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center transition-colors hover:bg-primary/5"
              aria-label="Toggle menu"
            >
              <div className={`transition-all duration-300 ${mobileOpen ? "rotate-90 opacity-0 absolute" : ""}`}>
                <Menu size={20} className="text-primary" />
              </div>
              <div className={`transition-all duration-300 ${!mobileOpen ? "-rotate-90 opacity-0 absolute" : ""}`}>
                <X size={20} className="text-primary" />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      {/* Fix: Changed z-40 to z-[60] so the drawer safely overlays the z-50 header */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          mobileOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 w-80 max-w-[90vw] h-full bg-card border-l border-border shadow-2xl
                      transition-transform duration-300 ease-out flex flex-col
                      ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <span className="text-xl font-heading font-black text-primary">
              Innovi<span className="text-accent">o</span>r
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 rounded-xl bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors"
            >
              <X size={18} className="text-foreground" />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {navItems.map((item, idx) => (
              <div key={item.label}>
                {item.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-foreground hover:bg-primary/5 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`text-muted-foreground transition-transform duration-200 ${activeDropdown === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {activeDropdown === item.label && (
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-3">
                        {item.dropdown?.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => handleScroll(e, sub.href)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-primary/5 transition-colors"
                          >
                            <div className={`w-8 h-8 rounded-lg ${sub.bg} flex items-center justify-center flex-shrink-0`}>
                              <sub.icon className={`w-4 h-4 ${sub.color}`} />
                            </div>
                            <div>
                              <p className={`font-bold text-sm ${sub.color}`}>{sub.label}</p>
                              <p className="text-xs text-muted-foreground font-medium">{sub.sub}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={getHref(item)}
                    onClick={(e) => handleScroll(e, getHref(item))}
                    className={`flex items-center px-4 py-3 rounded-xl font-bold transition-colors
                                ${isActiveSection(item)
                                  ? "bg-secondary/10 text-secondary"
                                  : "text-foreground hover:bg-primary/5"
                                }`}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Drawer footer CTA */}
          <div className="p-4 border-t border-border space-y-3">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-accent text-accent-foreground font-black py-3.5 rounded-xl btn-jelly"
            >
              <Phone size={16} /> Join a Class
            </Link>
            <Link
              href="/programs"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-card border-2 border-secondary/20 text-primary font-bold py-3 rounded-xl hover:bg-secondary/5 transition-colors"
            >
              <GraduationCap size={16} /> View Programs
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;