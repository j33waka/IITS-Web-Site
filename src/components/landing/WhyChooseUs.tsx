"use client";

import { Code, Wrench, Puzzle, Target, ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect, useCallback } from "react";

const features = [
  {
    icon: Code,
    title: "Coding Skills",
    description: "Learn Python, Scratch, and Arduino programming through fun, project-based lessons.",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/20",
  },
  {
    icon: Wrench,
    title: "Hardware & Building",
    description: "Get hands-on with real components — sensors, motors, LEDs, and microcontrollers.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    description: "Develop critical thinking and creative problem-solving through engineering challenges.",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/20",
  },
  {
    icon: Target,
    title: "Real-World Projects",
    description: "Build projects that work in the real world — from smart gardens to autonomous robots.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
];

const slides = [
  {
    src: "https://cdn.prod.website-files.com/61f7efd44d01cc87c88dc6f3/6669a88c9e7d85d246b43cab_hero%20image%20(2)%20(1).png",
    alt: "Young adult mentor helping a kid with robotics project",
    caption: "Hands-On Learning",
    sub: "Real mentors, real projects",
  },
  {
    src: "https://img.freepik.com/free-photo/father-son-making-robot_23-2148863417.jpg?semt=ais_user_personalization&w=740&q=80",
    alt: "Young adult teaching a child coding on laptop",
    caption: "1-on-1 Mentorship",
    sub: "Personalized guidance for every child",
  },
  {
    src: "https://images.stockcake.com/public/0/d/4/0d4d4f91-90f0-4dd8-94d7-53e923bd73ee_large/building-robots-together-stockcake.jpg",
    alt: "Young adults and kids collaborating on tech project",
    caption: "Team Collaboration",
    sub: "Learning together, growing together",
  },
];

const ImageCarousel = ({ isVisible }: { isVisible: boolean }) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const goTo = useCallback((index: number, dir: "left" | "right") => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 400);
  }, [isAnimating]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, "right");
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, "left");
  }, [current, goTo]);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isVisible, next]);

  return (
    <div className={`relative w-full max-w-md lg:max-w-full mx-auto transition-all duration-1000 ease-out
                    ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>

      {/* Main Image Frame - Changed to aspect-[4/5] to make it much bigger and taller */}
      <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] bg-muted z-10 border-4 border-card">

        {/* Slides */}
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-all duration-500 ease-in-out
              ${i === current
                ? "opacity-100 scale-100 z-10"
                : direction === "right"
                  ? "opacity-0 scale-105 z-0"
                  : "opacity-0 scale-95 z-0"
              }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

            {/* Caption */}
            <div className={`absolute bottom-0 left-0 right-0 p-8 md:p-10 z-20 transition-all duration-500
                            ${i === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
              <span className="inline-block bg-accent text-accent-foreground text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest mb-3">
                {slide.caption}
              </span>
              <p className="text-white font-bold text-base">{slide.sub}</p>
            </div>
          </div>
        ))}

        {/* Dot indicators */}
        <div className="absolute top-6 right-6 z-30 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? "right" : "left")}
              className={`rounded-full transition-all duration-300 border border-white/40 shadow-sm
                ${i === current ? "w-8 h-2.5 bg-accent" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>

      {/* Floating stats card 1 - MOVED TO TOP LEFT with z-50 */}
      <div className={`absolute -top-6 -left-6 md:-top-8 md:-left-8 z-50 bg-card border-2 border-secondary/20 rounded-2xl p-4 shadow-2xl
                      transition-all duration-1000 delay-500
                      ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="font-heading font-black text-primary text-xl leading-none">50+</p>
            <p className="text-xs text-muted-foreground font-semibold">Kids Trained</p>
          </div>
        </div>
      </div>

      {/* Floating rating card 2 - BOTTOM RIGHT with z-50 */}
      <div className={`absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 z-50 bg-card border-2 border-accent/20 rounded-2xl p-4 shadow-2xl
                      transition-all duration-1000 delay-700
                      ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <span className="text-2xl font-heading font-black text-accent">⭐</span>
          </div>
          <div>
            <p className="font-heading font-black text-primary text-xl leading-none">4.9/5</p>
            <p className="text-xs text-muted-foreground font-semibold">Parent Rating</p>
          </div>
        </div>
      </div>

    </div>
  );
};

const WhyChooseUs = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="why-us" className="py-32 relative z-10 overflow-hidden">

      {/* Subtle background blob */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-block bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Why Innovior
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            <span className="squiggly-underline">Why Choose Innovior?</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Skills that go beyond the classroom — preparing kids for the future with expert mentors by their side.
          </p>
        </div>

        {/* Two Column Layout: Image Left, Features Right */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">

          {/* LEFT: Image Carousel - Cleaned up wrapper classes so it fills the space */}
          <div className="relative w-full flex items-center justify-center lg:py-6">
            <ImageCarousel isVisible={isVisible} />
          </div>

          {/* RIGHT: Feature Cards */}
          <div className="space-y-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`group flex items-start gap-5 p-6 md:p-7 rounded-3xl bg-card border-2 ${feature.border}
                            hover:shadow-xl transition-all duration-500 hover:-translate-y-1 card-lift
                            ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                {/* Icon */}
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${feature.bg} border-2 ${feature.border}
                                flex items-center justify-center transition-all duration-300
                                group-hover:scale-110 group-hover:rotate-6 shadow-sm`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-heading font-black text-primary">{feature.title}</h3>
                    <CheckCircle2 className={`w-5 h-5 ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  </div>
                  <p className="text-muted-foreground text-[15px] font-medium leading-relaxed">{feature.description}</p>
                </div>

                {/* Hover accent line */}
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-0 group-hover:h-2/3 rounded-r-full ${feature.bg.replace('/10', '')} transition-all duration-300`} />
              </div>
            ))}

            {/* CTA */}
            <div className={`pt-6 transition-all duration-1000 delay-[800ms] ease-out
                            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <a
                href="/programs"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-black px-8 py-4 rounded-full btn-jelly shadow-xl shadow-primary/20 text-base"
              >
                Start Your Child's Journey
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;