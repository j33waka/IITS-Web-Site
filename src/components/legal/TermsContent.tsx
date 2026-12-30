"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, HelpCircle } from "lucide-react";

const sections = [
  {
    number: "1",
    title: "Acceptance of Terms",
    content: `By accessing or using any Innovior website, platform, or service (collectively, the "Services"), you agree to be bound by these Terms of Service. If you do not agree, please do not use our Services. These Terms apply to all visitors, clients, and users.`,
  },
  {
    number: "2",
    title: "Description of Services",
    content: "Innovior provides kids' technology education programs including robotics, IoT, and coding courses. The specific scope, deliverables, and terms of any engagement are governed by a separate enrollment agreement executed between Innovior and the client.",
  },
  {
    number: "3",
    title: "Use of Services",
    content: "You agree to use the Services only for lawful purposes and in a manner consistent with all applicable local, national, and international laws and regulations. You must not misuse our Services to transmit malware, conduct phishing attacks, or infringe the intellectual property rights of others.",
  },
  {
    number: "4",
    title: "Intellectual Property",
    content: "All content, designs, code, and materials on our website are the property of Innovior or our licensors and are protected by intellectual property laws. Student project deliverables remain the property of the student upon program completion.",
  },
  {
    number: "5",
    title: "Confidentiality",
    content: "Both parties agree to keep confidential any non-public information disclosed during an engagement. This obligation survives the termination of any project agreement. Confidentiality terms specific to a project are detailed in the applicable enrollment agreement.",
  },
  {
    number: "6",
    title: "Payment Terms",
    content: "Fees are outlined in program-specific enrollment agreements. Unless otherwise stated, invoices are due within 30 days of issue. Overdue accounts accrue interest at 1.5% per month. Innovior reserves the right to suspend access on overdue accounts after a 7-day notice period.",
  },
  {
    number: "7",
    title: "Limitation of Liability",
    content: "To the fullest extent permitted by law, Innovior shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of the use of or inability to use our Services. Our total aggregate liability shall not exceed the fees paid by you in the 3 months preceding the claim.",
  },
  {
    number: "8",
    title: "Disclaimer of Warranties",
    content: `The Services are provided on an "as is" and "as available" basis without warranties of any kind, express or implied, including but not limited to merchantability, fitness for a particular purpose, or non-infringement.`,
  },
  {
    number: "9",
    title: "Termination",
    content: "Either party may terminate a program enrollment in accordance with the terms defined in the applicable enrollment agreement. Innovior reserves the right to terminate access to its website or platform for users who violate these Terms at any time without notice.",
  },
  {
    number: "10",
    title: "Governing Law",
    content: "These Terms shall be governed by and construed in accordance with the laws of Sri Lanka. Any disputes shall be resolved through good-faith negotiation, and failing that, through binding arbitration in Kandy, Sri Lanka.",
  },
  {
    number: "11",
    title: "Changes to These Terms",
    content: "We reserve the right to update these Terms at any time. Updated Terms will be posted on this page with a revised date. Continued use of our Services after changes constitutes your acceptance of the revised Terms.",
  },
  {
    number: "12",
    title: "Contact",
    content: "Questions about these Terms? Contact us at: info@innovior.lk | Innovior, 67/7/8, Nattaranpotha, Kundasale, Kandy.",
  },
];

const SectionCard = ({ section, index, isVisible }: { section: typeof sections[0]; index: number; isVisible: boolean }) => (
  <div
    className={`bg-card rounded-2xl border border-border/60 p-6 md:p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-md
                transition-all duration-500
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    style={{ transitionDelay: `${index * 50}ms` }}
  >
    <div className="flex flex-col md:flex-row items-start gap-5 md:gap-6">
      {/* Clean Circular Badge - Scaled up */}
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 text-accent font-heading font-black text-base flex items-center justify-center">
        {section.number.padStart(2, "0")}
      </div>
      
      {/* Content */}
      <div className="pt-1">
        {/* Text sizes bumped to match Privacy page */}
        <h2 className="text-xl font-heading font-bold text-primary mb-3">{section.title}</h2>
        <p className="text-foreground/80 text-base md:text-lg leading-relaxed font-medium">{section.content}</p>
      </div>
    </div>
  </div>
);

export default function TermsContent() {
  const { ref: introRef, isVisible: introVisible } = useScrollReveal(0.2);
  const { ref: sectionsRef, isVisible: sectionsVisible } = useScrollReveal(0.05);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal(0.3);

  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">

      {/* Intro Block - Bigger, bolder text */}
      <div
        ref={introRef}
        className={`bg-accent/5 rounded-3xl p-8 md:p-10 mb-10 transition-all duration-1000 ease-out
                    ${introVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-primary/90 font-medium leading-relaxed text-lg md:text-xl">
          Please read these Terms carefully before using any{" "}
          <strong className="text-primary font-black">Innovior</strong> service. They govern your relationship with Innovior and any products or services we provide to you.
        </p>
      </div>

      {/* Sections */}
      <div ref={sectionsRef} className="space-y-5">
        {sections.map((section, i) => (
          <SectionCard key={section.number} section={section} index={i} isVisible={sectionsVisible} />
        ))}
      </div>

      {/* Bottom CTA - Attractive, Compact & Centered */}
      <div
        ref={ctaRef}
        className={`mt-12 bg-accent/5 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center
                    transition-all duration-1000 ease-out
                    ${ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-5 shadow-sm">
          <HelpCircle className="w-7 h-7 text-accent" />
        </div>
        <h3 className="text-2xl font-heading font-black text-primary mb-3">Questions About Our Terms?</h3>
        <p className="text-muted-foreground text-base mb-8 font-medium">We're happy to clarify anything in plain language.</p>
        <a
          href="mailto:info@innovior.lk"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-4 rounded-full transition-colors text-base"
        >
          <Mail className="w-5 h-5" />
          Email Us at info@innovior.lk
        </a>
      </div>

    </div>
  );
}