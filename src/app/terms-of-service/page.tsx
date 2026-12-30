import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import FloatingBackground from "@/components/landing/FloatingBackground";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service | Innovior Kids' Tech Academy",
  description: "Terms and conditions governing your use of Innovior services.",
};

export default function TermsOfService() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />

        {/* HERO HEADER - No background color, FloatingBackground shows through */}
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
                <FileText className="w-8 h-8 text-accent" />
              </div>
              <div>
                <span className="text-accent text-sm font-bold uppercase tracking-widest block mb-1 bg-accent/10 px-3 py-0.5 rounded-full w-fit">
                  Legal
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
                  Terms of Service
                </h1>
              </div>
            </div>

            <p className="text-muted-foreground font-semibold mt-4 ml-[84px]">
              Last updated: February 20, 2026
            </p>
          </div>
        </div>

        <TermsContent />
        <FooterCTA />
      </div>
    </div>
  );
}