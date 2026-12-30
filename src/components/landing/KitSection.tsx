"use client";

import { useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Cpu, Wifi, Zap, Activity, Gamepad2, Settings, Star, Package, MousePointerClick, RotateCcw } from "lucide-react";

const kitItems = [
  {
    icon: Cpu,
    title: "Microcontroller",
    desc: "The 'brain' of your robot — processes code and controls all components.",
    color: "text-secondary",
    bg: "bg-secondary/20",
    floatClass: "animate-float-vertical-slow",
  },
  {
    icon: Zap,
    title: "LEDs & Wires",
    desc: "Essential circuitry to bring your hardware alive with light and power.",
    color: "text-accent",
    bg: "bg-accent/20",
    floatClass: "animate-float-vertical-fast",
  },
  {
    icon: Wifi,
    title: "IoT Module",
    desc: "Wi-Fi chips that connect your robot to the cloud and the internet.",
    color: "text-blue-400",
    bg: "bg-blue-400/20",
    floatClass: "animate-float-vertical-medium",
  },
  {
    icon: Activity,
    title: "Smart Sensors",
    desc: "Ultrasonic and light sensors let your robot detect its surroundings.",
    color: "text-green-400",
    bg: "bg-green-400/20",
    floatClass: "animate-float-vertical-slow",
  },
  {
    icon: Gamepad2,
    title: "Motors & Servos",
    desc: "Micro-motors that provide movement, steering, and mechanical action.",
    color: "text-purple-400",
    bg: "bg-purple-400/20",
    floatClass: "animate-float-vertical-fast",
  },
  {
    icon: Settings,
    title: "Chassis Parts",
    desc: "Snap-together structural pieces to build the physical body of your bot.",
    color: "text-orange-400",
    bg: "bg-orange-400/20",
    floatClass: "animate-float-vertical-medium",
  },
];

const KitCard = ({
  item,
  index,
  isOpen,
  align,
}: {
  item: typeof kitItems[0];
  index: number;
  isOpen: boolean;
  align: "left" | "right";
}) => (
  <div
    className={`transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
                ${isOpen
                  ? "opacity-100 translate-x-0 scale-100"
                  : `opacity-0 scale-90 ${align === "left" ? "-translate-x-8" : "translate-x-8"}`
                }`}
    style={{ transitionDelay: isOpen ? `${100 + index * 100}ms` : "0ms" }}
  >
    <div className={`${item.floatClass}`} style={{ animationDelay: `${index * 0.4}s` }}>
      <div className="group flex items-start gap-4 bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 hover:scale-[1.03] cursor-pointer transition-all duration-300">
        <div className={`flex-shrink-0 p-2.5 rounded-xl ${item.bg} group-hover:scale-110 transition-transform duration-300`}>
          <item.icon className={`w-5 h-5 ${item.color}`} />
        </div>
        <div>
          <h4 className="font-heading font-bold text-white text-sm leading-tight mb-1">{item.title}</h4>
          <p className="text-white/60 text-xs leading-snug">{item.desc}</p>
        </div>
      </div>
    </div>
  </div>
);

const KitSection = () => {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [isOpen, setIsOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boxRef.current || !isOpen) return;
    const rect = boxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({ x: (y / rect.height) * -18, y: (x / rect.width) * 18 });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  const leftItems = kitItems.slice(0, 3);
  const rightItems = kitItems.slice(3, 6);

  return (
    <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative z-10">

      {/* ANIMATED BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "4rem 4rem",
            maskImage: "radial-gradient(circle at center, black, transparent 80%)",
          }}
        />
        <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-secondary/30 rounded-full blur-[100px] animate-blob-morph" />
        <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] animate-blob-morph" style={{ animationDelay: "2s" }} />
        <div className={`absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] transition-all duration-1000 ${isOpen ? "w-[800px] h-[800px] bg-accent/10 animate-pulse" : "w-[600px] h-[600px] bg-white/5 animate-pulse-glow"}`} />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">

        {/* SECTION HEADER */}
        <div className={`text-center mb-12 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="inline-flex items-center gap-2 bg-white/10 text-white/90 font-bold text-sm px-5 py-2 rounded-full uppercase tracking-widest mb-5 border border-white/20 backdrop-blur-sm">
            {/* <Package className="w-4 h-4 text-accent" /> */}
            What's Inside
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black mb-4">
            Inside the <span className="text-accent">Innovior Box</span>
          </h2>

          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto font-medium mb-6">
            Every student receives a premium, hands-on engineering kit delivered right to their door.{" "}
            <span className="text-accent font-bold">Click the box</span> to see what they will master!
          </p>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2.5 bg-accent text-accent-foreground px-8 py-3 rounded-full font-black tracking-widest uppercase text-sm shadow-[0_0_30px_rgba(239,68,68,0.6)]">
              <Star className="w-4 h-4 fill-current" />
              The Starter Kit
            </div>
          </div>
        </div>

        {/* MAIN LAYOUT: Left | Center Box | Right */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 xl:gap-12 max-w-7xl mx-auto">

          {/* LEFT CARDS */}
          <div className={`flex flex-col gap-3 w-full lg:w-[280px] xl:w-[320px] transition-all duration-1000 ease-out
                          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
            {leftItems.map((item, i) => (
              <KitCard key={item.title} item={item} index={i} isOpen={isOpen} align="left" />
            ))}
          </div>

          {/* CENTER BOX */}
          <div
            className={`flex-shrink-0 flex flex-col items-center justify-center transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
            style={{ transitionDelay: "300ms" }}
          >
            {/* Box container */}
            <div className="relative w-52 h-52 md:w-60 md:h-60 lg:w-72 lg:h-72">

              {/* Glow behind box */}
              <div className={`absolute inset-[-24px] rounded-full blur-3xl transition-all duration-1000 ${isOpen ? "bg-accent/30 opacity-100" : "bg-accent/20 opacity-80"} animate-pulse-glow`} />

              {/* Tilt wrapper */}
              <div
                ref={boxRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => !isOpen && setIsOpen(true)}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                  transformStyle: "preserve-3d",
                  transition: rotate.x === 0 && rotate.y === 0 ? "transform 0.6s ease-out" : "transform 0.1s ease-out",
                  cursor: isOpen ? "grab" : "pointer",
                }}
              >
                {/* Spinning orbit rings */}
                <div
                  className="absolute inset-[-16px] rounded-full border-2 border-dashed border-white/15 animate-spin-slow"
                  style={{ animationDuration: "15s" }}
                />
                <div
                  className="absolute inset-[-32px] rounded-full border border-dotted border-accent/25 animate-spin-slow"
                  style={{ animationDuration: "25s", animationDirection: "reverse" }}
                />

                {/* CLOSED: Package box */}
                <img
                  src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Package/3D/package_3d.png"
                  alt="Closed Innovior Box"
                  className={`absolute inset-0 m-auto w-[90%] h-[90%] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)]
                              transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                              ${isOpen ? "opacity-0 scale-0 rotate-12" : "opacity-100 scale-100 rotate-0"}`}
                />

                {/* OPEN: Robot / Tech kit */}
                <img
                  src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Robot/3D/robot_3d.png"
                  alt="Innovior Tech Kit"
                  className={`absolute inset-0 m-auto w-[95%] h-[95%] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)]
                              transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                              ${isOpen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 -rotate-12"}`}
                />
              </div>
            </div>

            {/* CTA / Label below box */}
            <div className="mt-10 flex flex-col items-center gap-3">
              {!isOpen ? (
                <button
                  onClick={() => setIsOpen(true)}
                  className="flex items-center gap-2 bg-white text-primary px-6 py-2.5 rounded-full font-black uppercase tracking-widest text-xs shadow-xl hover:bg-accent hover:text-white transition-all duration-300 btn-jelly"
                >
                  <MousePointerClick size={15} />
                  Click to Unbox
                </button>
              ) : (
                <div className="flex flex-col items-center gap-2 animate-fade-in">
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                    Hover to interact ✦
                  </p>
                  <button
                    onClick={() => { setIsOpen(false); setRotate({ x: 0, y: 0 }); }}
                    className="flex items-center gap-1.5 text-white/40 hover:text-white/80 text-xs font-semibold transition-colors duration-200"
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT CARDS */}
          <div className={`flex flex-col gap-3 w-full lg:w-[280px] xl:w-[320px] transition-all duration-1000 ease-out
                          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            {rightItems.map((item, i) => (
              <KitCard key={item.title} item={item} index={i + 3} isOpen={isOpen} align="right" />
            ))}
          </div>

        </div>

        {/* BOTTOM STATS BAR */}
        <div className={`mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-20 transition-all duration-1000 delay-700 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {[
            { value: "6+", label: "Kit Components" },
            { value: "100%", label: "Hands-On Learning" },
            { value: "Free", label: "Kit Delivery" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center relative group">
              {/* Separator dot */}
              {i > 0 && (
                <span className="absolute -left-10 md:-left-12 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/20 hidden md:block" />
              )}
              <p className="font-heading font-black text-3xl md:text-4xl text-accent group-hover:scale-110 transition-transform duration-300">{stat.value}</p>
              <p className="text-primary-foreground/60 text-sm font-semibold mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes floatVertical {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float-vertical-slow  { animation: floatVertical 6s ease-in-out infinite; }
        .animate-float-vertical-medium { animation: floatVertical 4.5s ease-in-out infinite; }
        .animate-float-vertical-fast  { animation: floatVertical 3.5s ease-in-out infinite; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }
      `}</style>

    </section>
  );
};

export default KitSection;