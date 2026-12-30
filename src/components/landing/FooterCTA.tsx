"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Phone, MapPin, Clock, Facebook, Linkedin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  programs: [
    { label: "Spark Juniors (Ages 4–8)", href: "#programs" },
    { label: "Spark Bots (Ages 9–13)", href: "#programs" },
    { label: "Spark Masters (Ages 14–17)", href: "#programs" },
  ],
  company: [
    { label: "About Us", href: "/contact" },
    { label: "Meet Our Mentors", href: "#mentors" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  contact: [
    { icon: Mail, label: "info@innovior.lk", href: "mailto:info@innovior.lk" },
    { icon: Phone, label: "+94 778 778 828", href: "tel:+94778778828" },
    { icon: MapPin, label: "67/7/8, Nattaranpotha, Kundasale, Kandy", href: "#" },
    { icon: Clock, label: "Mon – Sun, 8:30 AM – 4:30 PM", href: "#" },
  ],
};

const FooterCTA = () => {
  const { ref: footerRef, isVisible: footerVisible } = useScrollReveal(0.1);

  return (
    <footer id="contact" className="bg-primary text-primary-foreground relative overflow-hidden z-10 pt-20 pb-6 border-t-[8px] border-accent">

      {/* ANIMATED BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "4rem 4rem",
            maskImage: "radial-gradient(circle at top center, white, transparent 80%)",
          }}
        />
        <div className="absolute top-[10%] left-[10%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] animate-blob-morph" />
        <div className="absolute bottom-[0%] right-[10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] animate-blob-morph" style={{ animationDelay: "2s" }} />
      </div>

      <div
        ref={footerRef}
        className={`container mx-auto px-6 relative z-10 transition-all duration-1000 ease-out
                   ${footerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-4xl font-heading font-black text-white tracking-tight">
                Innovi<span className="text-accent">o</span>r
              </span>
            </Link>
            <p className="text-primary-foreground/80 font-medium leading-relaxed text-base mb-8">
              Sri Lanka's premier kids' tech academy. Engineering the next generation of innovators through robotics, IoT, and coding.
            </p>
            <div className="flex gap-3">
              {[
                { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/share/1BzZKaaEgC/" },
                { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/innovior-lanka/posts/?feedView=all" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10 group"
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-black text-white text-lg mb-6 uppercase tracking-wider">
              Programs
            </h4>
            <ul className="space-y-4">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-white font-semibold text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-200 overflow-hidden" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-black text-white text-lg mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-white font-semibold text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-200 overflow-hidden" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-black text-white text-lg mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-5">
              {footerLinks.contact.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-start gap-3 text-primary-foreground/70 hover:text-white font-semibold text-sm transition-colors duration-200 group"
                  >
                    <item.icon className="w-4 h-4 mt-0.5 flex-shrink-0 text-white" />
                    <span className="leading-snug">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 pt-6 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <span className="font-medium">
              © {new Date().getFullYear()} Innovior Institute of Technology Studies. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white font-medium transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-white font-medium transition-colors">
                Terms of Service
              </Link>
              <a href="#contact" className="hover:text-white font-medium transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;