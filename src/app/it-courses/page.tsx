import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import FloatingBackground from "@/components/landing/FloatingBackground";
import ItCoursesPageContent from "@/components/it-courses/ItCoursesPageContent";
import { ArrowLeft, GraduationCap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "IT Certificate Courses | Innovior Tech Academy",
  description: "Comprehensive 3-month foundation certificates in IoT, Robotics, AI, Python, and Web Development.",
};

export default function ItCoursesPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />

        {/* HERO */}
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
                <GraduationCap className="w-8 h-8 text-accent" />
              </div>
              <div>
                <span className="text-accent text-sm font-bold uppercase tracking-widest block mb-1 bg-accent/10 px-3 py-0.5 rounded-full w-fit">
                  Professional Tracks
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
                  IT Certificate Courses
                </h1>
              </div>
            </div>

            <p className="text-muted-foreground font-semibold mt-4 ml-[84px] max-w-2xl">
              Intensive 3-month foundation courses designed to give students a powerful head start in modern technology, software development, and hardware engineering.
            </p>
          </div>
        </div>

        <ItCoursesPageContent />
        <FooterCTA />
      </div>
    </div>
  );
}