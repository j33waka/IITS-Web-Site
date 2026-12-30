"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight, Rocket } from "lucide-react";
import Link from "next/link";

const CTABanner = () => {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div className="py-16 lg:py-20 relative z-10">
      <div
        ref={ref}
        className={`container mx-auto px-6 text-center max-w-4xl transition-all duration-1000 ease-out
                    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <span className="inline-block bg-accent/10 text-accent font-bold text-xs md:text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-accent/20">
          Limited Spots Available
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black mb-5 text-primary leading-tight">
          Ready to Spark Your Child's <span className="text-accent">Imagination?</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8 font-medium">
          Give your child a head start in technology. Book a free trial class today and watch them build something amazing.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/programs"
            className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground font-black text-base px-8 py-4 rounded-full btn-jelly shadow-lg shadow-accent/30 w-full sm:w-auto"
          >
            <Rocket size={24} /> Explore Programs
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-card hover:bg-secondary/5 text-primary font-bold text-base px-8 py-3.5 rounded-full border-2 border-secondary/20 transition-all duration-300 w-full sm:w-auto"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTABanner;