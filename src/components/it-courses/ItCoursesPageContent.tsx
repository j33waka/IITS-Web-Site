"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Monitor, Radio, CheckCircle2, Clock, Calendar, Users,
  ArrowRight, Zap, Shield, Trophy, MapPin, Sparkles,
  Package, BookOpen, X, HelpCircle, Mail, Star
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const programs = [
  {
    id: "iot-and-robotics",
    icon: Radio,
    title: "Certificate in IoT & Robotics",
    subtitle: "Hardware & Connectivity",
    ages: "Foundation Level",
    level: "Certificate",
    levelColor: "text-secondary", 
    levelBg: "bg-secondary/10",
    borderColor: "border-secondary/30",
    accentColor: "text-secondary", 
    accentBg: "bg-secondary/10",
    description:
      "Master the Internet of Things and Robotics. Learn Arduino programming, explore advanced IoT concepts, and build real-world product prototypes.",
    highlights: [
      "Arduino Programming",
      "Advanced IoT Concepts",
      "Prototyping & Product Building",
    ],
    outcomes: [
      "Write advanced Arduino code",
      "Design IoT architecture",
      "Build a complete hardware prototype",
    ],
    duration: "3 Months",
    sessions: "1 day/week",
    sessionLength: "6 hrs/session",
    classSize: "Foundation Level", 
    image: "https://www.southampton.ac.uk/leaf_content/uploads/minima-on-chip-9.jpg",
    price: "Contact for details",
    popular: true, 
  },
  {
    id: "it-with-ai-and-robotics",
    icon: Monitor,
    title: "Certificate in IT with AI & Robotics",
    subtitle: "Software & Systems",
    ages: "Foundation Level",
    level: "Certificate",
    levelColor: "text-accent", 
    levelBg: "bg-accent/10",
    borderColor: "border-accent/20",
    accentColor: "text-accent", 
    accentBg: "bg-accent/10",
    description:
      "A comprehensive technology foundation covering ICT basics, Python programming, web development, and artificial intelligence integrated with robotics.",
    highlights: [
      "ICT Foundation & Web Development",
      "Python Programming Fundamentals",
      "AI & Robotic Knowledge",
    ],
    outcomes: [
      "Build responsive websites",
      "Write and execute Python scripts",
      "Understand core AI integration",
    ],
    duration: "3 Months",
    sessions: "1 day/week",
    sessionLength: "6 hrs/session",
    classSize: "Foundation Level", 
    image: "https://www.shutterstock.com/image-photo/stem-education-class-diverse-children-600nw-2658700671.jpg",
    price: "Contact for details",
    popular: false,
  },
];

const scheduleData = [
  {
    id: "iot-and-robotics",
    program: "IoT & Robotics",
    tag: "In-Person",
    color: "border-secondary/20",
    headerBg: "bg-secondary/5",
    textColor: "text-secondary",
    items: [
      { day: "Tuesday", times: ["09:00 AM – 03:00 PM"], branch: "Kundasale" },
    ]
  },
  {
    id: "it-with-ai-and-robotics",
    program: "IT, AI & Robotics",
    tag: "In-Person",
    color: "border-accent/20",
    headerBg: "bg-accent/5",
    textColor: "text-accent",
    items: [
      { day: "Monday", times: ["09:00 AM – 03:00 PM"], branch: "Kundasale" },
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
      {program.popular && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-50">
          <span className="inline-flex items-center gap-1.5 bg-accent text-white font-black text-[11px] md:text-xs px-4 py-1.5 rounded-full shadow-[0_6px_20px_rgba(229,57,53,0.6)] uppercase tracking-widest whitespace-nowrap">
            <Star className="w-3.5 h-3.5 fill-current" /> High Demand
          </span>
        </div>
      )}

      <div className={`relative bg-card rounded-3xl border-2 ${program.borderColor} overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col flex-1 ${program.popular ? "ring-4 ring-secondary/20" : ""}`}>
        
        <div className="relative h-60 overflow-hidden bg-muted">
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={program.image} 
            alt={program.title} 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute top-4 left-4 z-20">
            <span className={`inline-flex items-center gap-2 bg-background/80 backdrop-blur-md border border-border/50 text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm ${program.levelColor}`}>
              <program.icon className={`w-3.5 h-3.5 ${program.levelColor}`} />
              {program.level}
            </span>
          </div>
        </div>

        <div className="px-7 pb-7 flex-1 flex flex-col relative z-20 -mt-4">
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

          <div className="mb-6 flex-1">
            <h4 className={`text-xs font-black uppercase tracking-widest ${program.accentColor} mb-3`}>What You'll Learn</h4>
            <ul className="space-y-2.5">
              {program.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-foreground/80">
                  <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${program.accentColor} mt-0.5`} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between gap-4 pt-5 border-t border-border mt-auto">
            <div>
              <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Investment</p>
              <p className={`text-lg font-heading font-black ${program.accentColor}`}>{program.price}</p>
            </div>
            <button
              onClick={() => setShowOutcomes(true)}
              className={`inline-flex items-center gap-2 font-black text-[13px] px-4 py-2.5 rounded-full transition-colors ${program.accentBg} ${program.accentColor} hover:bg-opacity-80 border ${program.borderColor}`}
            >
              View Outcomes
            </button>
          </div>
        </div>

        {/* POPUP */}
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
          
          <p className="text-xs font-semibold text-muted-foreground mb-4">Core achievements upon completion:</p>
          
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
    { label: "Level", values: ["Foundation", "Foundation"] },
    { label: "Duration", values: ["3 Months", "3 Months"] },
    { label: "Session Length", values: ["6 hrs per day", "6 hrs per day"] },
    { label: "Frequency", values: ["1 day per week", "1 day per week"] },
    { label: "Primary Focus", values: ["Hardware & Electronics", "Software & Logic"] },
    { label: "Key Tech", values: ["Arduino, IoT, Prototyping", "Python, Web Dev, AI"] },
    { label: "Certificate", values: ["Yes", "Yes"] },
  ];

  return (
    <div ref={ref} className={`mt-32 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
      <div className="text-center mb-12">
        <span className="inline-block bg-accent/10 text-accent font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
          Compare Courses
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-black text-primary">
          Side-by-Side Comparison
        </h2>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border/60 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] bg-card max-w-4xl mx-auto">
        <table className="w-full min-w-[600px]">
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
                    {val === "Yes" ? (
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
      <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
          <Calendar className="w-4 h-4" /> Weekly Timetable
        </span>
        <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
          Intensive Course Schedule
        </h2>
        <p className="text-muted-foreground text-lg font-medium max-w-xl mx-auto">
          These are deep-dive foundation courses consisting of 6-hour hands-on sessions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
        {scheduleData.map((course, i) => (
          <div
            key={course.id}
            className={`bg-card rounded-3xl border-2 ${course.color} overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: `${200 + i * 100}ms` }}
          >
            <div className={`p-6 text-center border-b ${course.color} ${course.headerBg}`}>
              <h4 className={`font-heading font-black text-2xl mb-3 ${course.textColor}`}>
                {course.program}
              </h4>
              <span className="inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-background rounded-full px-3 py-1 shadow-sm border border-border/50">
                <MapPin size={12} className={course.textColor} />
                {course.tag}
              </span>
            </div>

            <div className="p-6 space-y-8">
              {course.items.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="inline-block border-b-2 border-border/60 pb-1 mb-4 px-6">
                    <span className="font-heading font-bold text-[17px] text-foreground/80">{item.day}</span>
                  </div>

                  <div className="mb-5">
                     <span className={`text-[11px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full ${course.textColor} ${course.headerBg} border border-current/20`}>
                        {item.branch}
                     </span>
                  </div>
                  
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

// ─── ROOT EXPORT ──────────────────────────────────────────────────────────────

export default function ItCoursesPageContent() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div className="container mx-auto px-6 pb-20 max-w-7xl">
      <div ref={ref} className={`grid lg:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto ${isVisible ? "opacity-100" : "opacity-0"}`}>
        {programs.map((program, i) => (
          <ProgramCard key={program.id} program={program} index={i} isVisible={isVisible} />
        ))}
      </div>

      <ComparisonSection />
      <TimetableSection />
    </div>
  );
}