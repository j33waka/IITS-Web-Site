import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import FloatingBackground from "@/components/landing/FloatingBackground";
import PrivacyPolicyContent from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Innovior Kids' Tech Academy",
  description: "How Innovior collects, uses, and protects your personal information.",
};

export default function PrivacyPolicy() {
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
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center border-2 border-secondary/20">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <span className="text-secondary text-sm font-bold uppercase tracking-widest block mb-1 bg-secondary/10 px-3 py-0.5 rounded-full w-fit">
                  Legal
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
                  Privacy Policy
                </h1>
              </div>
            </div>

            <p className="text-muted-foreground font-semibold mt-4 ml-[84px]">
              Last updated: February 20, 2026
            </p>
          </div>
        </div>

        <PrivacyPolicyContent />
        <FooterCTA />
      </div>
    </div>
  );
}