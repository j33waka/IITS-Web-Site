"use client";

import { 
  Cog, Lightbulb, Wifi, Cpu, Zap, CircuitBoard, 
  Rocket, Star, Bot, Gamepad2, Code, Cloud, Monitor 
} from "lucide-react";

// Using Tailwind responsive classes (w- h-) instead of hardcoded numbers
// so they shrink on mobile and grow on md (desktop) screens
const floatingIcons = [
  // Top Region
  { Icon: Star, className: "top-[5%] left-[8%] animate-float-slow text-accent/45", sizes: "w-4 h-4 md:w-7 md:h-7" },
  { Icon: Cloud, className: "top-[8%] left-[45%] animate-float-medium text-secondary/35", sizes: "w-6 h-6 md:w-12 md:h-12" },
  { Icon: Lightbulb, className: "top-[12%] right-[12%] animate-float-fast text-accent/40", sizes: "w-5 h-5 md:w-10 md:h-10" },
  { Icon: Cpu, className: "top-[18%] right-[40%] animate-float-slow text-primary/35", sizes: "w-6 h-6 md:w-11 md:h-11" },

  // Middle-Upper Region
  { Icon: Wifi, className: "top-[28%] left-[5%] animate-float-fast text-secondary/40", sizes: "w-5 h-5 md:w-9 md:h-9" },
  { Icon: Bot, className: "top-[32%] right-[8%] animate-float-slow text-primary/45", sizes: "w-6 h-6 md:w-11 md:h-11" },
  { Icon: Code, className: "top-[40%] left-[18%] animate-float-medium text-accent/35", sizes: "w-4 h-4 md:w-8 md:h-8" },
  
  // Middle Region
  { Icon: Zap, className: "top-[50%] right-[22%] animate-float-fast text-accent/45", sizes: "w-4 h-4 md:w-8 md:h-8" },
  { Icon: CircuitBoard, className: "top-[55%] left-[6%] animate-float-medium text-secondary/35", sizes: "w-8 h-8 md:w-14 md:h-14" },
  { Icon: Monitor, className: "top-[60%] right-[5%] animate-float-slow text-primary/35", sizes: "w-5 h-5 md:w-10 md:h-10" },

  // Middle-Lower Region
  { Icon: Rocket, className: "top-[70%] left-[12%] animate-float-fast text-accent/40", sizes: "w-5 h-5 md:w-9 md:h-9" },
  { Icon: Cog, className: "top-[72%] right-[30%] animate-float-medium text-secondary/40", sizes: "w-6 h-6 md:w-11 md:h-11" },
  { Icon: Gamepad2, className: "top-[82%] right-[8%] animate-float-slow text-primary/40", sizes: "w-5 h-5 md:w-10 md:h-10" },

  // Bottom Region
  { Icon: Cpu, className: "top-[88%] left-[35%] animate-float-medium text-secondary/35", sizes: "w-5 h-5 md:w-10 md:h-10" },
  { Icon: Zap, className: "top-[90%] left-[8%] animate-float-fast text-accent/45", sizes: "w-4 h-4 md:w-7 md:h-7" },
  { Icon: Star, className: "top-[92%] right-[45%] animate-float-slow text-secondary/40", sizes: "w-4 h-4 md:w-6 md:h-6" },
];

const FloatingBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft gradient bg blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute top-[40%] left-[40%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl animate-float-slow" />

      {/* Floating icons with spin */}
      {floatingIcons.map(({ Icon, className, sizes }, i) => (
        <div key={i} className={`absolute ${className}`} style={{ animationDelay: `${i * 0.7}s` }}>
          {/* Sizing is now handled by the 'sizes' string which contains Tailwind classes */}
          <Icon className={`${sizes} ${i % 3 === 0 ? "animate-spin-slow" : ""}`} />
        </div>
      ))}
    </div>
  );
};

export default FloatingBackground;