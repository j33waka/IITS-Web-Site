"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Cpu, Flower2, Gamepad2, Lightbulb, Radio, Cog } from "lucide-react";

const projects = [
  { title: "Smart Plant Waterer", student: "Aisha, 11", icon: Flower2, emoji: "🌱", color: "text-green-500" },
  { title: "Mini-Bot Racer", student: "Leo, 9", icon: Gamepad2, emoji: "🏎️", color: "text-secondary" },
  { title: "Home Weather Station", student: "Maya, 13", icon: Radio, emoji: "🌤️", color: "text-accent" },
  { title: "LED Music Visualizer", student: "Sam, 12", icon: Lightbulb, emoji: "🎵", color: "text-secondary" },
  { title: "Robotic Arm Gripper", student: "Kai, 14", icon: Cpu, emoji: "🤖", color: "text-primary" },
  { title: "Smart Door Lock", student: "Zara, 10", icon: Cog, emoji: "🔐", color: "text-accent" },
];

const ProjectHallOfFame = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-background">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-4">
            🏆 <span className="squiggly-underline">Student Project Hall of Fame</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Check out the amazing things our young innovators have built!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group relative bg-card rounded-3xl p-6 border-2 border-secondary/10 card-lift scroll-reveal ${isVisible ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Decorative gear shape in corner */}
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-lg">{project.emoji}</span>
              </div>

              <div className={`w-14 h-14 rounded-2xl bg-card border-2 border-secondary/20 flex items-center justify-center mb-4`}>
                <project.icon className={`h-7 w-7 ${project.color}`} />
              </div>
              <h3 className="text-lg font-heading font-bold text-primary mb-1">{project.title}</h3>
              <p className="text-sm text-muted-foreground font-semibold">Built by {project.student}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectHallOfFame;
