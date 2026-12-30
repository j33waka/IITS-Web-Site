"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Bot, Cog, Radio, CheckCircle2, Clock, Calendar, Users, Star,
  ArrowRight, Zap, Shield, Trophy, MapPin, Sparkles,
  Package, BookOpen, X, HelpCircle, Mail
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const programs = [
  {
    id: "spark-juniors",
    icon: Bot,
    title: "Spark Juniors",
    subtitle: "Where curiosity meets technology",
    ages: "Ages 4–8",
    level: "Beginner",
    levelColor: "text-primary", // Dark Blue
    levelBg: "bg-primary/10",
    borderColor: "border-primary/20",
    accentColor: "text-primary", // Dark Blue
    accentBg: "bg-primary/10",
    description:
      "A perfect introduction to the world of robotics. Children build a foundation in basic electronics and visual programming through hands-on stages.",
    highlights: [
      "Basic electronics & Microbit",
      "Scratch Programming",
      "Tinkercad & Arduino Nano",
    ],
    outcomes: [
      "Understand basic circuits",
      "Build visual programming logic",
      "Complete a working final project",
    ],
    duration: "8 Months",
    sessions: "1 session/week",
    sessionLength: "120 min/session",
    classSize: "Anyone can join!",
    image: "https://www.raspberrypi.org/app/uploads/2020/11/CoolestProjects_03072020-150-cropped-scaled.jpg",
    price: "LKR 3,500/month",
    popular: false,
  },
  {
    id: "spark-bots",
    icon: Cog,
    title: "Spark Bots",
    subtitle: "Where hardware meets code",
    ages: "Ages 9–13",
    level: "Intermediate",
    levelColor: "text-secondary", // Light Blue
    levelBg: "bg-secondary/10",
    borderColor: "border-secondary/30",
    accentColor: "text-secondary", // Light Blue
    accentBg: "bg-secondary/10",
    description:
      "Students dive deeper into hardware by building circuits with microcontrollers, exploring new sensors, and testing complete prototypes.",
    highlights: [
      "Electronic & Programming fundamentals",
      "Circuit building with Microcontrollers",
      "Prototype building with Arduino",
    ],
    outcomes: [
      "Master electronic fundamentals",
      "Explore and integrate new sensors",
      "Complete product build and testing",
    ],
    duration: "8 Months",
    sessions: "1 session/week",
    sessionLength: "120 min/session",
    classSize: "Anyone can join!",
    image: "https://cdn.prod.website-files.com/61f7efd44d01cc87c88dc6f3/640311d1c3eece396e50089a_Robotics-for-Kids.jpg",
    price: "LKR 3,500/month",
    popular: true, 
  },
  {
    id: "spark-masters",
    icon: Radio,
    title: "Spark Masters",
    subtitle: "Advanced mechanical design",
    ages: "Ages 14–17",
    level: "Advanced",
    levelColor: "text-accent", // Red
    levelBg: "bg-accent/10",
    borderColor: "border-accent/20",
    accentColor: "text-accent", // Red
    accentBg: "bg-accent/10",
    description:
      "For older students ready for advanced systems. Covering complex power management, motor drivers, IoT development, and mechanical design.",
    highlights: [
      "Advanced Circuits & Power",
      "Motors & Motor Drivers",
      "IoT development & Mechanical Design",
    ],
    outcomes: [
      "Understand complex Robotics Systems",
      "Master advanced project designing",
      "Build connected IoT applications",
    ],
    duration: "8 Months",
    sessions: "1 session/week",
    sessionLength: "120 min/session",
    classSize: "Anyone can join!",
    image: "https://media.skilldeer.com/550x450/c44f60755a394a59f9720519617584baace861c5.png",
    price: "LKR 3,800/month",
    popular: false,
  },
];

const scheduleData = [
  {
    id: "spark-juniors",
    program: "Spark Juniors",
    tag: "In-Person",
    color: "border-primary/20", // Dark Blue
    headerBg: "bg-primary/5",
    textColor: "text-primary",
    items: [
      { day: "Saturday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale & Matale" },
      { day: "Sunday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale" },
      { day: "Sunday", times: ["01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kandy" },
    ]
  },
  {
    id: "spark-bots",
    program: "Spark Bots",
    tag: "In-Person",
    color: "border-secondary/20", // Light Blue
    headerBg: "bg-secondary/5",
    textColor: "text-secondary",
    items: [
      { day: "Saturday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale & Matale" },
      { day: "Sunday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale" },
      { day: "Sunday", times: ["01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kandy" },
    ]
  },
  {
    id: "spark-masters",
    program: "Spark Masters",
    tag: "In-Person",
    color: "border-accent/20", // Red
    headerBg: "bg-accent/5",
    textColor: "text-accent",
    items: [
      { day: "Saturday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale & Matale" },
      { day: "Sunday", times: ["08:30 AM – 10:30 AM", "10:30 AM – 12:30 PM", "01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kundasale" },
      { day: "Sunday", times: ["01:00 PM – 03:00 PM", "03:00 PM – 05:00 PM"], branch: "Kandy" },
    ]
  }
];

// ─── PROGRAM CARD WITH LOCAL POPUP ────────────────────────────────────────────

const ProgramCard = ({ program, index, isVisible }: { program: typeof programs[0]; index: number; isVisible: boolean }) => {
  const [showOutcomes, setShowOutcomes] = useState(false);

  return (
    <div
      className={`group relative transition-all duration-700 ease-out flex flex-col h-full mt-6
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Popular badge - Red matching theme */}
      {program.popular && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-50">
          <span className="inline-flex items-center gap-1.5 bg-accent text-white font-black text-[11px] md:text-xs px-4 py-1.5 rounded-full shadow-[0_6px_20px_rgba(229,57,53,0.6)] uppercase tracking-widest whitespace-nowrap">
            <Star className="w-3.5 h-3.5 fill-current" /> Most Popular
          </span>
        </div>
      )}

      {/* Main Card Container */}
      <div className={`relative bg-card rounded-3xl border-2 ${program.borderColor} overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col flex-1 ${program.popular ? "ring-4 ring-secondary/20" : ""}`}>

        {/* Top Image with Blur Fade */}
        <div className="relative h-60 overflow-hidden bg-muted">
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent z-10" />
          
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={program.image} 
            alt={program.title} 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
          />
          
          {/* Glassmorphic Level Badge (Top Left) */}
          <div className="absolute top-4 left-4 z-20">
            <span className={`inline-flex items-center gap-2 bg-background/80 backdrop-blur-md border border-border/50 text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm ${program.accentColor}`}>
              <program.icon className={`w-3.5 h-3.5 ${program.accentColor}`} />
              {program.level}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="px-7 pb-7 flex-1 flex flex-col relative z-20 -mt-4">
          
          {/* Header info */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <div className={`inline-block text-xs font-black ${program.accentColor} uppercase tracking-widest mb-1.5`}>
                {program.ages}
              </div>
              <h3 className={`text-2xl lg:text-3xl font-heading font-black ${program.accentColor} leading-tight`}>{program.title}</h3>
            </div>
          </div>

          <p className="text-muted-foreground text-[15px] leading-relaxed mb-6 font-medium">
            {program.description}
          </p>

          {/* Clean Stats Grid */}
          <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-6 py-5 border-y border-border">
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${program.accentColor}`} />
              <span className="text-[13px] font-bold text-foreground/80">{program.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className={`w-4 h-4 ${program.accentColor}`} />
              <span className="text-[13px] font-bold text-foreground/80">{program.sessions}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className={`w-4 h-4 ${program.accentColor}`} />
              <span className="text-[13px] font-bold text-foreground/80">{program.sessionLength}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${program.accentColor}`} />
              <span className="text-[13px] font-bold text-foreground/80">{program.classSize}</span>
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-6 flex-1">
            <h4 className={`text-xs font-black uppercase tracking-widest ${program.accentColor} mb-3`}>What They'll Learn</h4>
            <ul className="space-y-2.5">
              {program.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-foreground/80">
                  <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${program.accentColor} mt-0.5`} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Price & View Outcomes Button */}
          <div className="flex items-center justify-between gap-4 pt-5 border-t border-border mt-auto">
            <div>
              <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Starting from</p>
              <p className={`text-xl font-heading font-black ${program.accentColor}`}>{program.price}</p>
            </div>
            <button
              onClick={() => setShowOutcomes(true)}
              className={`inline-flex items-center gap-2 font-black text-[13px] px-4 py-2.5 rounded-full transition-colors ${program.accentBg} ${program.accentColor} hover:bg-opacity-80 border ${program.borderColor}`}
            >
              View Outcomes
            </button>
          </div>
          
        </div>

        {/* --- SMALL LOCALIZED POPUP DIALOG --- */}
        <div
          className={`absolute bottom-5 left-4 right-4 z-50 bg-background rounded-2xl p-6 border border-border shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] transition-all duration-300 origin-bottom
                      ${showOutcomes ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4 pointer-events-none"}`}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <Trophy className={`w-5 h-5 ${program.accentColor}`} />
              <h4 className={`font-heading font-black ${program.accentColor} text-lg`}>Outcomes</h4>
            </div>
            <button onClick={() => setShowOutcomes(false)} className="text-muted-foreground hover:text-primary bg-muted p-1 rounded-full transition-colors">
              <X size={16} />
            </button>
          </div>
          
          <p className="text-xs font-semibold text-muted-foreground mb-4">What your child will achieve:</p>
          
          <ul className="space-y-3">
            {program.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3 text-sm font-bold text-foreground/80">
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${program.accentColor} mt-0.5`} />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// ─── COMPARISON TABLE ─────────────────────────────────────────────────────────

const ComparisonSection = () => {
  const { ref, isVisible } = useScrollReveal(0.15);

  const rows = [
    { label: "Age Group", values: ["4–8 years", "9–13 years", "14–17 years"] },
    { label: "Level", values: ["Beginner", "Intermediate", "Advanced"] },
    { label: "Duration", values: ["8 Months", "8 Months", "8 Months"] },
    { label: "Session Length", values: ["120 min", "120 min", "120 min"] },
    { label: "Key Tech", values: ["Scratch / Microbit", "Arduino / Microcontrollers", "IoT / Motor Drivers"] },
    { label: "Hardware Kit", values: ["Included", "Included", "Included"] },
    { label: "Certificate", values: ["Yes", "Yes", "Yes"] },
  ];

  return (
    <div ref={ref} className={`mt-32 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
      <div className="text-center mb-12">
        <span className="inline-block bg-accent/10 text-accent font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
          Compare Programs
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-black text-primary">
          Side-by-Side Comparison
        </h2>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border/60 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] bg-card">
        <table className="w-full min-w-[768px]">
          <thead>
            <tr className="bg-primary/5 border-b border-border/60">
              <th className="text-left px-8 py-6 font-heading font-black text-primary text-base w-48">Feature</th>
              {programs.map((p) => (
                <th key={p.id} className="px-8 py-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <p.icon className={`w-8 h-8 ${p.accentColor}`} />
                    <span className={`font-heading font-black text-lg ${p.accentColor}`}>{p.title}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={row.label}
                className={`border-b border-border/40 transition-colors hover:bg-primary/5
                            ${ri % 2 === 0 ? "bg-card" : "bg-primary/[0.02]"}`}
              >
                <td className="px-8 py-5 font-bold text-base text-foreground/80">{row.label}</td>
                {row.values.map((val, vi) => (
                  <td key={vi} className="px-8 py-5 text-center text-base font-semibold text-foreground/70">
                    {val === "Yes" || val === "Included" ? (
                      <span className="inline-flex items-center gap-2 text-green-600">
                        <CheckCircle2 className="w-5 h-5" /> {val}
                      </span>
                    ) : (
                      val
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── TIMETABLE ────────────────────────────────────────────────────────────────

const TimetableSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div id="timetable" ref={ref} className="mt-32">
      {/* Header */}
      <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
          <Calendar className="w-4 h-4" /> Weekly Timetable
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
          Find Your Perfect Time
        </h2>
        <p className="text-muted-foreground text-lg font-medium max-w-xl mx-auto">
          All classes run weekly. Choose the program that fits your schedule best!
        </p>
      </div>

      {/* Grid Layout - 3 Columns for the 3 Kids programs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch w-full">
        {scheduleData.map((course, i) => (
          <div
            key={course.id}
            className={`bg-card rounded-3xl border-2 ${course.color} overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: `${200 + i * 100}ms` }}
          >
            {/* Card Header */}
            <div className={`p-6 text-center border-b ${course.color} ${course.headerBg}`}>
              <h4 className={`font-heading font-black text-2xl mb-3 ${course.textColor}`}>
                {course.program}
              </h4>
              <span className="inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-background rounded-full px-3 py-1 shadow-sm border border-border/50">
                <MapPin size={12} className={course.textColor} />
                {course.tag}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-6 space-y-8">
              {course.items.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  
                  {/* Day Header */}
                  <div className="inline-block border-b-2 border-border/60 pb-1 mb-4 px-6">
                    <span className="font-heading font-bold text-[17px] text-foreground/80">{item.day}</span>
                  </div>

                  {/* HIGHLIGHTED Branch Tag */}
                  <div className="mb-5">
                     <span className={`text-[11px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full ${course.textColor} ${course.headerBg} border border-current/20`}>
                        {item.branch}
                     </span>
                  </div>
                  
                  {/* Times List */}
                  <div className="space-y-3 w-full">
                    {item.times.map((t, tidx) => (
                      <div key={tidx} className="flex items-center justify-center gap-2">
                        <Clock size={14} className="text-muted-foreground/50" />
                        <p className="text-muted-foreground text-[15px] font-semibold">
                          {t}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── BOTTOM CONTACT CTA ───────────────────────────────────────────────────────

const BottomCTA = () => {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <div
      ref={ref}
      className={`mt-32 mb-10 bg-primary rounded-3xl p-10 md:p-16 text-primary-foreground relative overflow-hidden
                  transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: "4rem 4rem",
        }}
      />
      <div className="absolute top-[-20%] right-[-5%] w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-blob-morph" />
      <div className="absolute bottom-[-20%] left-[-5%] w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-blob-morph" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 mb-6 bg-white/20 text-white font-bold text-sm px-4 py-2 rounded-full border border-white/30 uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" /> Need Advice?
          </div>
          <h3 className="text-4xl md:text-5xl font-heading font-black mb-4 leading-tight">
            Not sure which track? <br />
            <span className="text-accent">We're here to help!</span>
          </h3>
          <p className="text-primary-foreground/80 text-lg font-medium max-w-xl mx-auto lg:mx-0">
            Get in touch with our team to discuss your child's interests, and we will help you find the perfect program tailored just for them.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 flex-shrink-0 w-full sm:w-auto">
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-accent text-white font-black px-10 py-4 rounded-full btn-jelly shadow-xl shadow-accent/30 text-lg w-full"
          >
            Contact Us Now <ArrowRight size={20} />
          </a>
          <a
            href="mailto:info@innovior.lk"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-10 py-4 rounded-full border border-white/20 transition-all duration-300 text-lg w-full"
          >
            <Mail size={18} /> Email Us
          </a>
        </div>
      </div>
    </div>
  );
};

// ─── ROOT EXPORT ──────────────────────────────────────────────────────────────

const ProgramsHeader = () => {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`flex flex-wrap gap-4 justify-center mb-8 transition-all duration-1000 ease-out
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      {[
        { icon: Shield, label: "Expert Mentorship" },
        { icon: Package, label: "Kit delivered free" },
        { icon: Zap, label: "Start any Monday" },
      ].map((badge) => (
        <div key={badge.label} className="inline-flex items-center gap-2.5 bg-card border border-border/60 rounded-full px-5 py-2.5 text-base font-bold text-foreground/80 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)]">
          <badge.icon className="w-5 h-5 text-accent" /> {badge.label}
        </div>
      ))}
    </div>
  );
};

export default function ProgramsPageContent() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div className="container mx-auto px-6 pb-20 max-w-7xl">

      <ProgramsHeader />

      {/* Program Cards */}
      <div ref={ref} className="grid lg:grid-cols-3 gap-8 mt-12">
        {programs.map((program, i) => (
          <ProgramCard 
            key={program.id} 
            program={program} 
            index={i} 
            isVisible={isVisible} 
          />
        ))}
      </div>

      {/* Comparison Table */}
      <ComparisonSection />

      {/* Timetable */}
      <TimetableSection />

      {/* Bottom CTA */}
      <BottomCTA />

    </div>
  );
}