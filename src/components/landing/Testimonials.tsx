"use client";

import { Star, Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    quote: "Every week my son comes home excited to show what he made. The classes are both educational and fun.",
    name: "Nadeesha Perera",
    role: "Parent of Kaveen, Age 9",
    // Using DiceBear API for unique person avatars based on the seed name
    image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Nadeesha",
    highlight: "2 months of incredible growth",
    borderColor: "border-secondary/30",
    badgeBg: "bg-secondary/10",
    badgeColor: "text-secondary",
  },
  {
    quote: "The best part is seeing the smile on my son's face when he shows the robot he built. The mentors make learning fun and engaging.",
    name: "Ruwan Silva",
    role: "Parent of Senuka, Age 13",
    image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ruwan",
    highlight: "Built a real weather station",
    borderColor: "border-primary/30",
    badgeBg: "bg-primary/10",
    badgeColor: "text-primary",
  },
  {
    quote: "My daughter loves coming to these classes. She talks about the projects all week and can't wait for the next session!",
    name: "Fathima Rizwan",
    role: "Parent of Amani, Age 11",
    image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Fathima",
    highlight: "Built smart device solo",
    borderColor: "border-accent/30",
    badgeBg: "bg-accent/10",
    badgeColor: "text-accent",
  },
  {
    quote: "The instructors are very supportive and encouraging. My child has learned so much while having fun at the same time.",
    name: "Dilini Fernando",
    role: "Parent of Hiruni, Age 14",
    image: "https://api.dicebear.com/9.x/avataaars/svg?seed=Dilini2",
    highlight: "Presented IoT project at school",
    borderColor: "border-secondary/30",
    badgeBg: "bg-secondary/10",
    badgeColor: "text-secondary",
  },
];

// Removed the bottom margin here so we can control spacing in the parent flex column
const Stars = () => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
    ))}
  </div>
);

const TestimonialCard = ({ t, index, isVisible }: { t: typeof testimonials[0]; index: number; isVisible: boolean }) => (
  <div
    className={`group relative bg-card rounded-3xl p-8 border-2 ${t.borderColor}
                shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
    style={{ transitionDelay: `${index * 150}ms` }}
  >
    {/* Giant quote icon background */}
    <div className="absolute -top-4 -right-4 pointer-events-none select-none opacity-[0.04] group-hover:opacity-[0.07] transition-opacity duration-500">
      <Quote className="w-40 h-40 text-primary" />
    </div>

    {/* Top: Highlight badge stacked above Stars */}
    <div className="flex flex-col items-start gap-4 mb-6">
      <span className={`w-fit text-xs font-black px-3 py-3 rounded-full ${t.badgeBg} ${t.badgeColor} border ${t.borderColor} leading-none`}>
        {t.highlight}
      </span>
      <Stars />
    </div>

    {/* Quote */}
    <div className="relative mb-8">
      <Quote className={`w-6 h-6 ${t.badgeColor} mb-3 opacity-60`} />
      <p className="text-foreground/80 leading-relaxed font-medium text-[15px]">
        "{t.quote}"
      </p>
    </div>

    {/* Divider */}
    <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-6" />

    {/* Author */}
    <div className="flex items-center gap-4">
      <div className={`relative w-14 h-14 rounded-full overflow-hidden border-2 ${t.borderColor} flex-shrink-0 bg-muted`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={t.image}
          alt={t.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div>
        <p className="font-heading font-black text-primary text-base leading-tight">{t.name}</p>
        <p className="text-sm text-muted-foreground font-semibold mt-0.5">{t.role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-32 relative z-10 overflow-hidden">

      {/* Subtle background blob */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-block bg-accent/10 text-accent font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            What <span className="squiggly-underline">Parents Say</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Don't just take our word for it — hear from the families who've seen the transformation firsthand.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} isVisible={isVisible} />
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className={`flex flex-wrap items-center justify-center gap-8 mt-16 transition-all duration-1000 delay-700 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {[
            { value: "50+", label: "Happy Families" },
            { value: "4.9★", label: "Average Rating" },
            { value: "100%", label: "Would Recommend" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading font-black text-3xl text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;