"use client";

import { MousePointerClick, MapPin, Rocket, ArrowRight, CheckCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    step: "01",
    icon: MousePointerClick,
    title: "Pick Your Track",
    description: "Explore our Spark curriculum and select the perfect age-appropriate robotics program for your child.",
    iconColor: "text-secondary",
    iconBg: "bg-secondary/20",
    borderColor: "border-secondary/30",
    glowColor: "shadow-secondary/20",
    badge: "Step 1",
    badgeColor: "bg-secondary/10 text-secondary",
    perks: ["Ages 4–17", "3 Unique Spark Tracks", "Beginner to Advanced"],
  },
  {
    step: "02",
    icon: MapPin,
    title: "Choose Your Branch",
    description: "Select the most convenient Innovior location for you. All our centers are equipped with state-of-the-art hardware.",
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    borderColor: "border-primary/30",
    glowColor: "shadow-primary/20",
    badge: "Step 2",
    badgeColor: "bg-primary/10 text-primary",
    perks: ["Kundasale Center", "Kandy Center", "Matale Center"],
  },
  {
    step: "03",
    icon: Rocket,
    title: "Start Innovating!",
    description: "Join our expert mentors in-person to start building circuits, writing code, and creating amazing real-world projects.",
    iconColor: "text-accent",
    iconBg: "bg-accent/20",
    borderColor: "border-accent/30",
    glowColor: "shadow-accent/20",
    badge: "Step 3",
    badgeColor: "bg-accent/10 text-accent",
    perks: ["Hands-on Learning", "Expert Mentors", "Hardware Provided"],
  },
];

const StepCard = ({ step, index, isVisible }: { step: typeof steps[0]; index: number; isVisible: boolean }) => {
  const isMiddle = index === 1;

  return (
    <div
      className={`relative flex flex-col transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Step Number Bubble - Top */}
      <div className="flex justify-center mb-10 relative z-20">
        <div className={`relative w-16 h-16 rounded-full border-4 ${step.borderColor} bg-card flex items-center justify-center shadow-lg`}>
          <span className={`font-heading font-black text-xl ${step.iconColor}`}>{step.step}</span>
          {/* Ping animation on the active dot */}
          <span className={`absolute inset-0 rounded-full ${step.iconBg} animate-ping opacity-30`} />
        </div>
      </div>

      {/* Card */}
      <div
        className={`group relative flex-1 bg-card rounded-3xl border-2 ${step.borderColor} p-8 shadow-xl hover:shadow-2xl 
                    transition-all duration-500 hover:-translate-y-3 overflow-hidden
                    ${isMiddle ? "lg:scale-105 lg:-mt-4 z-10" : ""}`}
      >
        {/* Glow Effect on Hover */}
        <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${step.iconBg} blur-2xl -z-10`} />

        {/* Giant background number */}
        <div className={`absolute -bottom-4 -right-2 font-heading font-black text-[140px] leading-none select-none pointer-events-none
                        ${step.iconColor} opacity-[0.04] transition-all duration-500 group-hover:opacity-[0.08] group-hover:scale-110`}>
          {step.step}
        </div>

        {/* Badge */}
        <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5 ${step.badgeColor}`}>
          {step.badge}
        </span>

        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl ${step.iconBg} border-2 ${step.borderColor} flex items-center justify-center mb-6 
                        shadow-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
          <step.icon className={`h-8 w-8 ${step.iconColor}`} />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-heading font-black text-primary mb-3 leading-tight">
          {step.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground font-medium leading-relaxed mb-6">
          {step.description}
        </p>

        {/* Perks List */}
        <ul className="space-y-2">
          {step.perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2 text-sm font-semibold text-foreground/80">
              <CheckCircle className={`w-4 h-4 flex-shrink-0 ${step.iconColor}`} />
              {perk}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const HowItWorks = () => {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <section id="how-it-works" className="py-32 relative z-10 overflow-hidden">

      {/* Subtle background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-block bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            Your Journey in{" "}
            <span className="squiggly-underline">3 Easy Steps</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Your child's engineering adventure begins in three simple steps, entirely hands-on at our specialized learning centers.
          </p>
        </div>

        {/* Roadmap */}
        <div className="relative max-w-5xl mx-auto">

          {/* Animated Connecting Line (Desktop) */}
          {/* Adjusted top position (top-8) to perfectly intersect the center of the 64px (h-16) number bubbles */}
          <div className="hidden lg:block absolute top-8 left-[16.66%] right-[16.66%] z-0 h-1">
            
            {/* Static dashed track */}
            <div className="absolute inset-0 border-t-2 border-dashed border-secondary/20" />
            
            {/* Animated filled line */}
            <div
              className={`absolute top-[0px] left-0 h-[2px] bg-gradient-to-r from-secondary via-primary to-accent transition-all duration-[1500ms] ease-out`}
              style={{ width: isVisible ? "100%" : "0%" }}
            />
            
            {/* Animated dot traveling the line */}
            {isVisible && (
              <div className="absolute top-[1px] -translate-y-1/2 w-3 h-3 bg-accent rounded-full shadow-lg shadow-accent/50"
                style={{ animation: "travel-line 3s ease-in-out infinite" }} />
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6 relative z-10">
            {steps.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} isVisible={isVisible} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className={`text-center mt-16 transition-all duration-1000 delay-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="inline-flex items-center gap-3 bg-card border-2 border-secondary/20 rounded-2xl px-8 py-4 shadow-lg">
              <span className="text-muted-foreground font-semibold">Ready to get started?</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-black px-6 py-2.5 rounded-xl btn-jelly text-sm"
              >
                Contact Us Now <ArrowRight size={16} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Keyframe for the traveling dot */}
      <style>{`
        @keyframes travel-line {
          0% { left: 0%; opacity: 1; }
          90% { left: 100%; opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;