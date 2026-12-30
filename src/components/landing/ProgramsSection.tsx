"use client";

import { Bot, Cog, Radio, ArrowRight, CheckCircle2, Monitor } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Link from "next/link";

const programs = [
  {
    icon: Bot,
    title: "Spark Juniors",
    ages: "Ages 4–8",
    label: "Beginner",
    description: "A perfect introduction to the world of robotics. Children build a foundation in basic electronics and visual programming through hands-on stages.",
    features: [
      "Basic electronics & Microbit",
      "Scratch Programming",
      "Tinkercad & Arduino Nano"
    ],
    image: "https://www.raspberrypi.org/app/uploads/2020/11/CoolestProjects_03072020-150-cropped-scaled.jpg",
    shape1Color: "bg-primary",
    shape2Color: "bg-accent",
    labelBg: "bg-primary/10",
    labelColor: "text-primary",
    hrefPrefix: "/programs#"
  },
  {
    icon: Cog,
    title: "Spark Bots",
    ages: "Ages 9–13",
    label: "Intermediate",
    description: "Students dive deeper into hardware by building circuits with microcontrollers, exploring new sensors, and testing complete prototypes.",
    features: [
      "Electronic & Programming fundamentals",
      "Circuit building with Microcontrollers",
      "Prototype building with Arduino"
    ],
    image: "https://cdn.prod.website-files.com/61f7efd44d01cc87c88dc6f3/640311d1c3eece396e50089a_Robotics-for-Kids.jpg",
    shape1Color: "bg-accent",
    shape2Color: "bg-secondary",
    labelBg: "bg-secondary/10",
    labelColor: "text-secondary",
    hrefPrefix: "/programs#"
  },
  {
    icon: Radio,
    title: "Spark Masters",
    ages: "Ages 14–17",
    label: "Advanced",
    description: "For older students ready for advanced systems. Covering complex power management, motor drivers, IoT development, and mechanical design.",
    features: [
      "Advanced Circuits & Power",
      "Motors & Motor Drivers",
      "IoT development & Mechanical Design"
    ],
    image: "https://media.skilldeer.com/550x450/c44f60755a394a59f9720519617584baace861c5.png",
    shape1Color: "bg-primary",
    shape2Color: "bg-accent",
    labelBg: "bg-accent/10", 
    labelColor: "text-accent",
    hrefPrefix: "/programs#"
  },
];

// Single combined IT course to display at the bottom
const professionalCourse = {
  icon: Monitor,
  title: "IT Certificate Courses",
  ages: "Foundation Level",
  label: "Professional Track",
  description: "Intensive 3-month foundation courses designed to give students a powerful head start in modern technology. Choose between IoT & Robotics or IT with AI.",
  features: [
    "Hardware: Arduino & IoT",
    "Software: Python & Web Dev",
    "Advanced Prototyping & AI"
  ],
  image: "https://www.southampton.ac.uk/leaf_content/uploads/minima-on-chip-9.jpg", 
  shape1Color: "bg-accent",
  shape2Color: "bg-secondary",
  labelBg: "bg-secondary/10", 
  labelColor: "text-secondary",
};

// Modified to accept custom section IDs and Hrefs
const ProgramRow = ({ program, index, customId, customHref }: { program: any; index: number, customId?: string, customHref?: string }) => {
  const { ref, isVisible } = useScrollReveal(0.2);
  const isImageLeft = index % 2 === 0;
  
  // Creates default IDs like "spark-juniors" unless a custom one is provided
  const sectionId = customId || program.title.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and").replace(/,/g, "");
  const targetHref = customHref || `${program.hrefPrefix}${sectionId}`;

  return (
    <div
      id={sectionId} 
      ref={ref}
      className={`flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 w-full scroll-mt-32 ${isImageLeft ? '' : 'lg:flex-row-reverse'}`}
    >
      {/* IMAGE */}
      <div
        className={`w-full lg:w-[45%] flex justify-center transition-all duration-1000 ease-out
                   ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      >
        <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px] flex items-center justify-center">
          {/* Animated Blob 1 */}
          <div
            className={`absolute inset-0 ${program.shape1Color} animate-spin-slow`}
            style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
          />
          {/* Animated Blob 2 */}
          <div
            className={`absolute inset-2 ${program.shape2Color} opacity-90`}
            style={{ borderRadius: '40% 60% 70% 30% / 50% 60% 30% 60%', animation: 'spin-slow 25s linear infinite reverse' }}
          />
          {/* Image Container */}
          <div className="relative z-10 w-[80%] h-[80%] rounded-full border-8 border-card shadow-2xl overflow-hidden bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>
        </div>
      </div>

      {/* TEXT CONTENT */}
      <div
        className={`w-full lg:w-[50%] space-y-6 transition-all duration-1000 delay-200 ease-out 
                   ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isImageLeft ? 'translate-x-12' : '-translate-x-12'}`}`}
      >
        {/* Top label row */}
        <div className="flex flex-wrap items-center gap-3">
          <div className={`w-14 h-14 rounded-2xl bg-card border-2 ${program.labelColor.replace('text', 'border')}/20 flex items-center justify-center shadow-lg`}>
            <program.icon className={`h-7 w-7 ${program.labelColor}`} />
          </div>
          <span className={`inline-block ${program.labelBg} ${program.labelColor} font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-wider`}>
            {program.ages}
          </span>
          <span className={`inline-block ${program.labelBg} ${program.labelColor} font-bold text-sm px-4 py-1.5 rounded-full border border-current/20`}>
            {program.label}
          </span>
        </div>

        <h3 className={`text-4xl lg:text-5xl font-heading font-black ${program.labelColor.includes('primary') ? 'text-primary' : program.labelColor} leading-tight`}>
          {program.title}
        </h3>

        <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed font-medium">
          {program.description}
        </p>

        <ul className="space-y-3 pt-2">
          {program.features.map((feature: string, idx: number) => (
            <li key={idx} className="flex items-center gap-3 text-foreground font-semibold">
              <CheckCircle2 className={`h-5 w-5 ${program.labelColor} flex-shrink-0`} />
              {feature}
            </li>
          ))}
        </ul>

        <div className="pt-6">
          <Link
            href={targetHref}
            className={`inline-flex items-center gap-2 bg-card border-2 ${program.labelColor.replace('text', 'border')}/20 text-foreground hover:${program.labelBg} font-bold px-8 py-4 rounded-full btn-jelly shadow-sm transition-colors`}
          >
            Explore Course <ArrowRight size={20} className={program.labelColor} />
          </Link>
        </div>
      </div>
    </div>
  );
};

const ProgramsSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="programs" className="py-24 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div
          ref={ref}
          className={`text-center mb-24 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="inline-block bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            <span className="squiggly-underline">Choose Your Track</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            Discover the perfect learning journey for your child, from their first block of code to mastering advanced real-world technologies.
          </p>
        </div>

        {/* Unified Programs List */}
        <div className="space-y-32 lg:space-y-40 max-w-6xl mx-auto">
          
          {/* Kids Programs */}
          {programs.map((program, i) => (
            <ProgramRow key={program.title} program={program} index={i} />
          ))}

          {/* IT Courses (Index 3 forces image to the right) */}
          <ProgramRow 
            program={professionalCourse} 
            index={3} 
            customId="it-courses" 
            customHref="/it-courses" 
          />

        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;