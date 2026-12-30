"use client";

import { useState, useEffect } from "react";
import { Target, Award, Cpu, Code, Rocket } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";

const heroSlides = [
  {
    src: "https://edscoop.com/wp-content/uploads/sites/4/2019/04/kids-working-on-robots-getty.jpg",
    alt: "Kids building robots and laughing",
  },
  {
    src: "https://assets.skyfilabs.com/images/blog/4-ways-to-teach-robotics-to-kids.webp",
    alt: "Child wearing VR headset and coding",
  },
  {
    src: "https://s3.amazonaws.com/m.definedlearning.com/marketing-site/images/blog/iStock-874565232-crop.webp",
    alt: "Group of students collaborating on an electronic circuit",
  },
];

const HeroSection = () => {
  const mounted = useMounted();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Utility class to trigger animations immediately on mount
  const getRevealClass = (delay: number) => {
    return `transform transition-all duration-1000 ease-out 
            ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-10">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* LEFT SIDE: Content */}
          <div className="w-full lg:w-[50%] text-left space-y-8 pt-10 lg:pt-0">
            <div className={`space-y-3 ${getRevealClass(100)}`} style={{ transitionDelay: '100ms' }}>
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-widest border border-primary/20">
                <Target className="w-4 h-4 text-accent" /> Empowering Next-Gen
              </span>
              
              <h2 className="text-xl md:text-2xl font-heading font-black text-primary uppercase tracking-wide">
                Innovior Institute of Technology Studies
              </h2>
            </div>

            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-heading font-black leading-[1.15] text-primary tracking-tighter ${getRevealClass(200)}`} style={{ transitionDelay: '300ms' }}>
              <span className="squiggly-underline">Build the Future</span><br />
              with Your Own <span className="text-secondary">Hands!</span>
            </h1>
            
            <p className={`text-xl text-muted-foreground/90 max-w-xl font-medium leading-relaxed ${getRevealClass(300)}`} style={{ transitionDelay: '500ms' }}>
              Sri Lanka's premier academy where kids aged 5–15 master Robotics, 
              IoT, and Coding through immersive, hands-on engineering challenges.
            </p>

            <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4 ${getRevealClass(400)}`} style={{ transitionDelay: '700ms' }}>
              <a
                href="/programs"
                className="inline-flex items-center justify-center gap-3 bg-accent text-accent-foreground font-black text-xl px-12 py-5 rounded-full btn-jelly shadow-lg shadow-accent/30 w-full sm:w-auto"
              >
                <Rocket size={24} /> Start Your Journey
              </a>
              <div className="flex items-center gap-3 bg-card border-2 border-secondary/10 p-4 rounded-3xl shadow-md w-full sm:w-auto">
                <div className="p-3 rounded-2xl bg-secondary/10 text-secondary"><Award size={28}/></div>
                <div>
                  <p className="font-heading font-black text-primary text-xl">#1 Tech Academy</p>
                  <p className="text-sm text-muted-foreground font-semibold">Awarded for Kids' STEM Innovation</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Image Slider - Now uses getRevealClass for entrance animation */}
          <div className={`w-full lg:w-[50%] relative flex items-center justify-center mt-10 lg:mt-0 ${getRevealClass(500)}`} style={{ transitionDelay: '500ms' }}>
            
            <div className="relative w-full aspect-square max-w-[450px] lg:max-w-[550px] mx-auto z-10">
              
              {/* Slide Images */}
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out border-4 border-card shadow-2xl overflow-hidden bg-muted rounded-[3rem]
                              ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              ))}
              
              {/* Top Icon */}
              <div className="absolute top-8 -left-6 lg:-left-8 p-4 bg-card/95 backdrop-blur-md rounded-2xl shadow-xl text-primary animate-float-slow z-20 border-2 border-primary/10">
                <Cpu size={36} />
              </div>
              
              {/* Bottom Icon */}
              <div className="absolute bottom-8 -right-4 lg:-right-8 p-5 bg-card/95 backdrop-blur-md rounded-2xl shadow-xl text-accent animate-float-fast z-20 border-2 border-accent/10">
                <Code size={40} />
              </div>
            </div>

            {/* Slider Navigation Dots */}
            <div className="absolute -bottom-10 flex gap-3 z-30">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-10 bg-accent' : 'w-3 bg-secondary/40 hover:bg-secondary'}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;