import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import FooterCTA from "@/components/landing/FooterCTA";
import FloatingBackground from "@/components/landing/FloatingBackground";
import ContactPageContent from "@/components/contact/ContactPageContent";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Contact | Innovior Kids' Tech Academy",
  description: "Learn about Innovior's mission to empower Sri Lanka's next generation of tech leaders, and get in touch with our team today.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingBackground />
      <div className="relative z-10">
        <Header />

        <div className="pt-32 pb-6 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-semibold text-sm mb-10 transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>

            <div className="flex items-center gap-5 mb-4">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center border border-secondary/20 shadow-sm">
                <MessageCircle className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <span className="text-secondary text-xs font-black uppercase tracking-widest block mb-1.5 bg-secondary/10 px-3 py-1 rounded-full w-fit">
                  About & Contact
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary leading-tight">
                  Let's Build <span className="text-secondary">Together</span>
                </h1>
              </div>
            </div>
            <p className="text-muted-foreground font-medium text-lg mt-4 ml-0 md:ml-[84px] max-w-2xl">
              Learn about our mission to empower Sri Lanka's youth, and reach out to our team to find the perfect tech track for your child.
            </p>
          </div>
        </div>

        <ContactPageContent />
        <FooterCTA />
      </div>
    </div>
  );
}