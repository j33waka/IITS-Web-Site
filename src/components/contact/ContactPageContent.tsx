"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2,
  Users, Trophy, Star, Rocket, Target, Zap, Heart,
  GraduationCap, Bot, Cpu, Code2, ArrowRight,
} from "lucide-react";

// ─── CONTACT INFO ─────────────────────────────────────────────────────────────

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "info@innovior.lk",
    href: "mailto:info@innovior.lk",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 778 778 828",
    href: "tel:+94778778828",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "67/7/8, Nattaranpotha, Kundasale, Kandy",
    // Link for users to open directly in Google Maps tab
    href: "https://www.google.com/maps/place/Innovior+institute+of+technology+studies/@7.2912446,80.686008,17z/data=!3m1!4b1!4m6!3m5!1s0x3ae367006bb71d79:0x853488d5e892c55b!8m2!3d7.2912393!4d80.6885829!16s%2Fg%2F11y2hszl7y?entry=ttu",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Sun, 8:30 AM – 4:30 PM",
    href: null,
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

// ─── ABOUT STATS ──────────────────────────────────────────────────────────────

const stats = [
  { value: "50+", label: "Happy Families", icon: Heart, color: "text-accent" },
  { value: "3", label: "Programs", icon: GraduationCap, color: "text-secondary" },
  { value: "4.9★", label: "Rating", icon: Star, color: "text-secondary" },
  { value: "100%", label: "Hands-On", icon: Rocket, color: "text-accent" },
];

const highlights = [
  { icon: Bot, title: "Tiny Techs", color: "text-primary" },
  { icon: Cpu, title: "Robo Builders", color: "text-secondary" },
  { icon: Code2, title: "IoT Innovators", color: "text-accent" },
];

// ─── ABOUT SECTION ────────────────────────────────────────────────────────────

const AboutSection = ({ isVisible }: { isVisible: boolean }) => (
  <div className={`transition-all duration-1000 ease-out mb-24 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
    
    {/* Main About Banner */}
    <div className="bg-primary rounded-[2rem] p-8 md:p-12 lg:p-16 text-primary-foreground relative overflow-hidden shadow-2xl mb-8">
      {/* Background grid & glows */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: "4rem 4rem",
        }}
      />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-blob-morph" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-blob-morph" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 bg-white/10 text-white font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-white/20 backdrop-blur-sm">
            <Target className="w-3.5 h-3.5 text-accent" /> About Innovior
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-6 leading-tight">
            Sri Lanka's Premier <br />
            <span className="text-accent">Kids' Tech Academy</span>
          </h2>
          <p className="text-primary-foreground/80 font-medium leading-relaxed text-lg mb-8 max-w-2xl mx-auto lg:mx-0">
            We believe every child has the potential to become an innovator. Through hands-on robotics, IoT, and coding programs, we transform curiosity into real-world skills — preparing Sri Lanka's next generation of tech leaders.
          </p>

          {/* Program Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            {highlights.map((h) => (
              <div key={h.title} className="flex items-center gap-2 bg-background/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5">
                <h.icon className={`w-4 h-4 ${h.color}`} />
                <p className="text-white font-bold text-sm tracking-wide">{h.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 flex-shrink-0 w-full sm:w-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 text-center hover:bg-background/20 transition-colors">
              <div className="flex justify-center mb-3">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <p className="font-heading font-black text-3xl mb-1">{stat.value}</p>
              <p className="text-primary-foreground/70 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Mission + Values Cards */}
    <div className="grid md:grid-cols-3 gap-6">
      {[
        {
          icon: Zap,
          title: "Our Mission",
          desc: "To empower children aged 5–15 with the technical skills, creative thinking, and confidence to build the future through hands-on STEM education.",
          color: "text-secondary",
          bg: "bg-secondary/10",
        },
        {
          icon: Trophy,
          title: "Our Approach",
          desc: "Every class is project-based. Students build real, working devices from day one. No passive learning—only making, breaking, and creating.",
          color: "text-primary",
          bg: "bg-primary/10",
        },
        {
          icon: Users,
          title: "Our Community",
          desc: "Small class sizes of max 8 students ensure every child gets personalized attention from our expert young mentors who genuinely love teaching.",
          color: "text-accent",
          bg: "bg-accent/10",
        },
      ].map((card, i) => (
        <div
          key={card.title}
          className="bg-card rounded-3xl border border-border/60 p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <div className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center mb-6`}>
            <card.icon className={`w-7 h-7 ${card.color}`} />
          </div>
          <h4 className="text-2xl font-heading font-black text-primary mb-3">{card.title}</h4>
          <p className="text-muted-foreground text-[15px] font-medium leading-relaxed">{card.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────

const ContactForm = ({ isVisible }: { isVisible: boolean }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // REMEMBER: Replace this with the new key generated from info@innovior.lk
          access_key: "4626e3bf-6620-4199-929f-5db513730f06",
          
          // 1. BETTER SUBJECT LINE
          subject: `🚀 New Lead: ${form.name} - ${form.program || "General Enquiry"}`,
          
          // 2. SENDER NAME
          from_name: "Innovior Website Portal",
          
          // 3. REPLY-TO DIRECTLY TO CUSTOMER
          replyto: form.email, 
          
          // 4. FORMATTED EMAIL BODY
          // Web3Forms uses these exact keys to build the email layout
          "Parent Name": form.name,
          "Email Address": form.email,
          "Contact Number": form.phone || "Not provided",
          "Program of Interest": form.program || "General Enquiry",
          "Message Details": form.message,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setSent(true);
      } else {
        alert("Something went wrong. Please try emailing us directly at info@innovior.lk.");
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`bg-card rounded-[2rem] border border-border/60 p-8 shadow-xl transition-all duration-1000 ease-out flex flex-col h-full
                  ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
      style={{ transitionDelay: "200ms" }}
    >
      <h3 className="text-4xl font-heading font-black text-primary mb-2">Message Us</h3>
      <p className="text-muted-foreground font-medium mb-8 text-base">Fill in the form and we'll get back to you within 24 hours.</p>

      {sent ? (
        <div className="flex flex-col items-center justify-center py-16 gap-4 flex-1">
          <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center border-4 border-secondary/30 mb-2">
            <CheckCircle2 className="w-12 h-12 text-secondary" />
          </div>
          <h4 className="text-3xl font-heading font-black text-primary">Message Sent!</h4>
          <p className="text-muted-foreground font-medium text-center text-lg max-w-sm">
            Thanks for reaching out! We'll reply to <span className="text-primary font-bold">{form.email}</span> soon.
          </p>
          <button
            onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", program: "", message: "" }); }}
            className="mt-6 text-base font-bold text-secondary hover:text-secondary/70 transition-colors underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
          <div>
            <label className="block text-sm font-bold text-primary mb-1.5">
              Name <span className="text-accent">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background text-foreground font-semibold placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary/60 focus:ring-2 focus:ring-secondary/20 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-primary mb-1.5">
                Email <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background text-foreground font-semibold placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary/60 focus:ring-2 focus:ring-secondary/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-primary mb-1.5">
                Phone <span className="text-muted-foreground font-medium">(optional)</span>
              </label>
              <input
                type="tel"
                placeholder="+94 778 778 828"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background text-foreground font-semibold placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary/60 focus:ring-2 focus:ring-secondary/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-primary mb-1.5">
              Interested In
            </label>
            <select
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background text-foreground font-semibold focus:outline-none focus:border-secondary/60 focus:ring-2 focus:ring-secondary/20 transition-all appearance-none"
            >
              <option value="">Select a program (optional)</option>
              <option value="Tiny Techs">Tiny Techs (Ages 5–7)</option>
              <option value="Robo Builders">Robo Builders (Ages 8–11)</option>
              <option value="IoT Innovators">IoT Innovators (Ages 12–15)</option>
              <option value="General Enquiry">General Enquiry</option>
            </select>
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-sm font-bold text-primary mb-1.5">
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              required
              placeholder="Tell us about your child and what you'd like to know..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full flex-1 min-h-[100px] px-4 py-3 rounded-xl border border-border/80 bg-background text-foreground font-semibold placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary/60 focus:ring-2 focus:ring-secondary/20 transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white font-black px-8 py-4 rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-lg mt-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

// ─── GET IN TOUCH CARD ────────────────────────────────────────────────────────

const GetInTouchCard = ({ isVisible }: { isVisible: boolean }) => (
  <div
    className={`bg-card rounded-[2rem] border border-border/60 p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] transition-all duration-1000 ease-out h-full flex flex-col
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
  >
    <h3 className="text-4xl font-heading font-black text-primary mb-2">Reach Out</h3>
    <p className="text-muted-foreground font-medium mb-6 text-base">Don't like forms? You can easily contact us using the details below.</p>

    <div className="flex flex-col gap-4 flex-1">
      {contactDetails.map((item) => (
        <div
          key={item.label}
          className={`flex-1 flex items-center gap-5 p-5 rounded-2xl border ${item.bg.replace('/10', '/5')} border-border/60 transition-all duration-300 hover:shadow-md hover:-translate-y-1 bg-background`}
        >
          <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
            <item.icon className={`w-6 h-6 ${item.color}`} />
          </div>
          <div className="min-w-0 pt-0.5">
            <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">{item.label}</p>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-bold text-base text-foreground/80 hover:text-primary transition-colors break-words block"
              >
                {item.value}
              </a>
            ) : (
              <p className="font-bold text-base text-foreground/80">{item.value}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── MAP SECTION ──────────────────────────────────────────────────────────────

const MapSection = ({ isVisible }: { isVisible: boolean }) => (
  <div
    className={`mt-8 bg-card rounded-[2rem] border border-border/60 overflow-hidden shadow-xl transition-all duration-1000 delay-300 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
  >
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-8 py-5 border-b border-border/60 bg-background/50">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
          <MapPin className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h4 className="font-heading font-black text-primary text-lg leading-tight">Our Location</h4>
          <p className="text-sm text-muted-foreground font-semibold">Innovior Institute, Kundasale, Kandy</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <a
          href="https://maps.apple.com/?q=7.2913,80.6865"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-secondary hover:text-secondary/70 transition-colors px-3 py-1.5 bg-secondary/10 rounded-lg"
        >
          Apple Maps
        </a>
        <a
          href="https://www.google.com/maps/place/Innovior+institute+of+technology+studies/@7.2912446,80.686008,17z/data=!3m1!4b1!4m6!3m5!1s0x3ae367006bb71d79:0x853488d5e892c55b!8m2!3d7.2912393!4d80.6885829!16s%2Fg%2F11y2hszl7y?entry=ttu"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-primary hover:text-primary/70 transition-colors px-3 py-1.5 bg-primary/10 rounded-lg"
        >
          Google Maps
        </a>
      </div>
    </div>

    {/* Real-time Google Maps Embed USING CORRECT EMBED URL */}
    <div className="relative h-96 lg:h-[450px] w-full bg-muted">
      <iframe
        title="Innovior Institute Location"
        src="https://maps.google.com/maps?q=Innovior+Institute+of+Technology+Studies,+Kundasale&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[1.05]"
      />
    </div>
  </div>
);

// ─── ROOT EXPORT ──────────────────────────────────────────────────────────────

export default function ContactPageContent() {
  const { ref: topRef, isVisible: topVisible } = useScrollReveal(0.1);
  const { ref: mapRef, isVisible: mapVisible } = useScrollReveal(0.1);
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal(0.1);

  return (
    <div className="container mx-auto px-6 pb-20 max-w-7xl">

      {/* ABOUT SECTION (Now at the top) */}
      <div ref={aboutRef}>
        <AboutSection isVisible={aboutVisible} />
      </div>

      {/* DIVIDER */}
      <div className="my-16 flex items-center gap-6">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <span className="text-5xl font-heading font-black text-primary px-4">Contact Us</span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-transparent" />
      </div>

      {/* CONTACT FORM + GET IN TOUCH - Equal 50/50 Columns & Smaller Width */}
      <div ref={topRef} className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto h-full items-stretch">
        <GetInTouchCard isVisible={topVisible} />
        <ContactForm isVisible={topVisible} />
      </div>

      {/* MAP */}
      <div ref={mapRef} className="max-w-5xl mx-auto">
        <MapSection isVisible={mapVisible} />
      </div>

      {/* BOTTOM QUICK CTA */}
      <div className="mt-16 max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 bg-card border border-border/80 rounded-[2rem] p-8 shadow-xl">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
            <Rocket className="w-7 h-7 text-secondary" />
          </div>
          <div>
            <p className="text-2xl font-heading font-black text-primary mb-1">Ready to enrol your child?</p>
            <p className="text-base text-muted-foreground font-medium">Explore our programs and find the perfect fit.</p>
          </div>
        </div>
        <a
          href="/programs"
          className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white font-black px-8 py-4 rounded-full shadow-lg shadow-secondary/25 text-base flex-shrink-0 transition-all"
        >
          View Programs <ArrowRight size={18} />
        </a>
      </div>

    </div>
  );
}