"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, HelpCircle } from "lucide-react";

const sections = [
  {
    number: "1",
    title: "Information We Collect",
    content: "We collect information you provide directly — such as your name, email address, company name, and message when you use our contact form or register for an account. We also automatically collect certain usage data including IP address, browser type, pages visited, and time on site through standard web server logs and cookies.",
  },
  {
    number: "2",
    title: "How We Use Your Information",
    content: "We use collected information to: respond to your inquiries and deliver the services you request; send transactional and administrative emails; improve our website and service offerings; comply with legal obligations; and prevent fraudulent or unauthorised use of our platform. We do not sell or rent your personal data to third parties.",
  },
  {
    number: "3",
    title: "Cookies",
    content: "We use essential cookies to keep you signed in and remember your preferences, and analytics cookies to understand how visitors interact with our site. You can disable cookies in your browser settings, though some site features may not function correctly without them.",
  },
  {
    number: "4",
    title: "Data Sharing",
    content: "We share your data only with trusted service providers who assist us in operating our business (such as cloud hosting and email delivery partners), under strict confidentiality agreements. We may also disclose information if required by law or to protect the rights and safety of Innovior and its users.",
  },
  {
    number: "5",
    title: "Data Retention",
    content: "We retain personal data for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. You may request deletion of your data at any time by contacting us at info@innovior.lk.",
  },
  {
    number: "6",
    title: "Your Rights",
    content: "Depending on your jurisdiction, you may have rights to access, correct, port, restrict, or delete the personal data we hold about you. To exercise any of these rights, please email info@innovior.lk. We will respond within 30 days.",
  },
  {
    number: "7",
    title: "Security",
    content: "We implement industry-standard security measures including TLS encryption in transit, AES-256 encryption at rest, regular penetration testing, and strict access controls. While we take all reasonable precautions, no system is 100% secure.",
  },
  {
    number: "8",
    title: "Children's Privacy",
    content: "Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us immediately.",
  },
  {
    number: "9",
    title: "Changes to This Policy",
    content: "We may update this Privacy Policy from time to time. We will notify registered users via email and post an updated version on this page with a revised date. Continued use of our services after changes take effect constitutes acceptance of the updated policy.",
  },
  {
    number: "10",
    title: "Contact Us",
    content: "If you have any questions about this Privacy Policy, please contact us at: info@innovior.lk | Innovior, 67/7/8, Nattaranpotha, Kundasale, Kandy.",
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
      {/* Scaled up the circular badge slightly */}
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary font-heading font-black text-base flex items-center justify-center">
        {section.number.padStart(2, "0")}
      </div>
      
      {/* Content */}
      <div className="pt-1">
        {/* Title bumped to text-xl */}
        <h2 className="text-xl font-heading font-bold text-primary mb-3">{section.title}</h2>
        {/* Text bumped to text-base/text-lg and made slightly darker/heavier */}
        <p className="text-foreground/80 text-base md:text-lg leading-relaxed font-medium">{section.content}</p>
      </div>
    </div>
  </div>
);

export default function PrivacyPolicyContent() {
  const { ref: introRef, isVisible: introVisible } = useScrollReveal(0.2);
  const { ref: sectionsRef, isVisible: sectionsVisible } = useScrollReveal(0.05);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal(0.3);

  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">

      {/* Intro Block - Bigger, bolder text */}
      <div
        ref={introRef}
        className={`bg-primary/5 rounded-3xl p-8 md:p-10 mb-10 transition-all duration-1000 ease-out
                    ${introVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-primary/90 font-medium leading-relaxed text-lg md:text-xl">
          <strong className="text-primary font-black">Innovior</strong> ("we", "our", or "us") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard information when you visit our website or use our services.
        </p>
      </div>

      {/* Sections */}
      <div ref={sectionsRef} className="space-y-5">
        {sections.map((section, i) => (
          <SectionCard key={section.number} section={section} index={i} isVisible={sectionsVisible} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div
        ref={ctaRef}
        className={`mt-12 bg-primary/5 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center
                    transition-all duration-1000 ease-out
                    ${ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-5 shadow-sm">
          <HelpCircle className="w-7 h-7 text-primary" />
        </div>
        <h3 className="text-2xl font-heading font-black text-primary mb-3">Have a Privacy Question?</h3>
        <p className="text-muted-foreground text-base mb-8 font-medium">Our team is happy to address any concerns.</p>
        <a
          href="mailto:info@innovior.lk"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-4 rounded-full transition-colors text-base"
        >
          <Mail className="w-5 h-5" />
          Email Us at info@innovior.lk
        </a>
      </div>

    </div>
  );
}