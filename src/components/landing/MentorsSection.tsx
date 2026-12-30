"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Heart, Linkedin, Code2, Cpu, Brush, ArrowRight } from "lucide-react";

const mentors = [
  {
    name: "Mentor Dilani",
    role: "Pixel Princess",
    bio: "Combines creativity and technology to help kids create games, animations, and digital designs.",
    favRobot: "Wall-E",
    textColor: "text-primary",
    borderColor: "border-primary/30",
    badgeBg: "bg-primary/10",
    glowColor: "shadow-primary/20",
    icon: Code2,
    image: "/mentors/dilani.jpg",
    skills: ["Game Design", "Digital Art"],
    linkedin: "https://www.linkedin.com/in/pooja-dissanayake",
  },
  {
    name: "Mentor Eashani",
    role: "Dream Builder",
    bio: "Helps students turn their imagination into amazing robots and inventions.",
    favRobot: "Rozzum",
    textColor: "text-secondary",
    borderColor: "border-secondary/30",
    badgeBg: "bg-secondary/10",
    glowColor: "shadow-secondary/20",
    icon: Cpu,
    image: "/mentors/eashani.jpg",
    skills: ["IoT", "Robot Design", "C++"],
    linkedin: "https://www.linkedin.com/in/eashani-karunathilake",
  },
  {
    name: "Mentor Iresha",
    role: "Idea Star",
    bio: "Inspires kids to create bright ideas and turn them into cool tech projects",
    favRobot: "Bay Max",
    textColor: "text-accent",
    borderColor: "border-accent/30",
    badgeBg: "bg-accent/10",
    glowColor: "shadow-accent/20",
    icon: Brush,
    image: "/mentors/iresha.png",
    skills: ["Creative Thinking", "Innovation"],
    linkedin: "https://www.linkedin.com/in/iresha-rajapaksha1",
  },
  {
    name: "Mentor Ashan",
    role: "Robot Commander",
    bio: "Leads young engineers to build powerful robots and complete fun missions.",
    favRobot: "R2-D2",
    textColor: "text-primary", 
    borderColor: "border-primary/30",
    badgeBg: "bg-primary/10",
    glowColor: "shadow-primary/20",
    icon: Brush,
    image: "/mentors/ashan.png",
    skills: ["Robotics", "Arduino", "Electronics"],
    linkedin: "https://www.linkedin.com/in/ashanjayathissa",
  },
  // {
  //   name: "Mentor Dilani",
  //   role: "Logic Master",
  //   bio: "Teaches kids how robots think and solve problems step by step.",
  //   favRobot: "Wall-E",
  //   textColor: "text-primary",
  //   borderColor: "border-primary/30",
  //   badgeBg: "bg-primary/10",
  //   glowColor: "shadow-primary/20",
  //   icon: Code2,
  //   image: "/mentors/dilani.jpg",
  //   skills: ["Coding Basics", "Algorithms"],
  //   linkedin: "https://www.linkedin.com/in/pooja-dissanayake",
  // },
];

const MentorCard = ({ mentor, index, isVisible }: { mentor: typeof mentors[0]; index: number; isVisible: boolean }) => {
  return (
    <div
      className={`group relative transition-all duration-700 ease-out flex flex-col h-full
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Card */}
      <div className={`relative flex flex-col flex-1 bg-card rounded-3xl border-2 ${mentor.borderColor} overflow-hidden
                      shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3`}>

        {/* Giant background icon */}
        <div className={`absolute -bottom-6 -right-6 pointer-events-none select-none opacity-[0.04]
                        group-hover:opacity-[0.07] transition-opacity duration-500`}>
          <mentor.icon className={`w-48 h-48 ${mentor.textColor}`} />
        </div>

        {/* Top image section */}
        <div className="relative h-64 overflow-hidden flex-shrink-0">
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card z-10`} />
          
          {/* Colored background behind image */}
          <div className={`absolute inset-0 ${mentor.badgeBg}`} />

          {/* Profile image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />

          {/* Role badge */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/50 backdrop-blur-md
                          border border-white/60 rounded-full px-3 py-1.5 shadow-sm">
            <mentor.icon className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-black uppercase tracking-widest text-primary">
              {mentor.role}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 flex flex-col flex-1">
          <h3 className="text-xl lg:text-2xl font-heading font-black text-primary mb-2">
            {mentor.name}
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
            {mentor.bio}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {mentor.skills.map((skill) => (
              <span
                key={skill}
                className={`text-xs font-bold px-3 py-1 rounded-full ${mentor.badgeBg} ${mentor.textColor} border ${mentor.borderColor}`}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className={`w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-5`} />

          {/* Fav Robot */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70">
              <Heart className={`w-4 h-4 ${mentor.textColor}`} />
              <span className="text-xs lg:text-sm">Fav Robot: <span className={`font-black ${mentor.textColor}`}>{mentor.favRobot}</span></span>
            </div>

            {/* Social Icons - Changed from button to anchor tag */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <a 
                href={mentor.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${mentor.name}'s LinkedIn profile`}
                className={`flex items-center justify-center p-2 rounded-xl ${mentor.badgeBg} ${mentor.textColor} hover:scale-110 transition-transform`}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MentorsSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="mentors" className="py-32 relative z-10 overflow-hidden">

      {/* Subtle blob - uses global FloatingBackground behind it */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-block bg-primary/10 text-primary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            <span className="squiggly-underline">Meet Your Mentors</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Our super-friendly tech experts are here to guide your kids every step of the way.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {mentors.map((mentor, i) => (
            <MentorCard key={mentor.name} mentor={mentor} index={i} isVisible={isVisible} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-3 bg-card border-2 border-secondary/20 rounded-2xl px-8 py-4 shadow-lg">
            <span className="text-muted-foreground font-semibold">Want to join our team?</span>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-black px-6 py-2.5 rounded-xl btn-jelly text-sm"
            >
              Contact Us Now <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MentorsSection;