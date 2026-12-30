"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Do I need to buy a high-end laptop for my child?",
    answer: "Not at all! Any basic laptop or desktop (Windows, Mac, or Chromebook) with an internet connection and a web browser is completely fine. Our platforms are lightweight and run directly in the browser.",
    category: "Equipment",
    categoryColor: "text-secondary",
    categoryBg: "bg-secondary/10",
  },
  {
    question: "Is coding and hardware safe for 5-year-olds?",
    answer: "Absolutely. For our 'Tiny Techs' (ages 5–7), we use completely safe, low-voltage snap-circuits and visual block-coding. There is no soldering or dangerous equipment involved at this level.",
    category: "Safety",
    categoryColor: "text-accent",
    categoryBg: "bg-accent/10",
  },
  {
    question: "What happens if my child misses a class?",
    answer: "Don't worry! Since our programs are highly personalized, our mentors will help your child catch up during their next session. We ensure they cover the missed concepts so they never fall behind on their hands-on projects.",
    category: "Classes",
    categoryColor: "text-primary",
    categoryBg: "bg-primary/10",
  },
  {
    question: "Do I need a technical background to help my child?",
    answer: "Zero technical background is required! Our mentors guide the students through everything. We actually encourage parents to sit back and watch their kids become the experts.",
    category: "Parents",
    categoryColor: "text-secondary",
    categoryBg: "bg-secondary/10",
  },
];

const FaqItem = ({
  faq,
  index,
  isOpen,
  onToggle,
  isVisible,
}: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isVisible: boolean;
}) => (
  <div
    className={`group transition-all duration-700 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    style={{ transitionDelay: `${200 + index * 120}ms` }}
  >
    <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 shadow-sm
                    ${isOpen
                      ? "border-secondary/40 shadow-lg shadow-secondary/10"
                      : "border-border hover:border-secondary/20 hover:shadow-md"
                    } bg-card`}>

      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-6 text-left focus:outline-none"
      >
        {/* Index number */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-heading font-black text-sm transition-colors duration-300
                        ${isOpen ? "bg-secondary text-secondary-foreground" : "bg-secondary/10 text-secondary"}`}>
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Question + Category */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${faq.categoryBg} ${faq.categoryColor}`}>
              {faq.category}
            </span>
          </div>
          <span className="font-heading font-bold text-base md:text-lg text-primary pr-4 leading-snug">
            {faq.question}
          </span>
        </div>

        {/* Toggle icon */}
        <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300
                        ${isOpen
                          ? "bg-accent text-accent-foreground rotate-0 scale-110"
                          : "bg-muted text-muted-foreground"
                        }`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>

      {/* Answer */}
      <div className={`grid transition-all duration-400 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pl-20">
            <div className="w-full h-px bg-gradient-to-r from-secondary/20 via-border to-transparent mb-4" />
            <p className="text-muted-foreground leading-relaxed font-medium">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
);

const FaqSection = () => {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 relative z-10 overflow-hidden">

      {/* Background blob */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">

        {/* Changed to items-center for vertical centering */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">

          {/* LEFT: FAQ Items (Swapped to be first in grid, order-2 on mobile) */}
          <div className="space-y-4 order-2 lg:order-1">
            {faqs.map((faq, index) => (
              <FaqItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* RIGHT: Header + decorative (Swapped to be second in grid, order-1 on mobile) */}
          <div className={`transition-all duration-1000 ease-out order-1 lg:order-2
                          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>

            <span className="inline-block bg-secondary/10 text-secondary font-bold text-sm px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              FAQ
            </span>

            <h2 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6 leading-tight">
              Got <span className="squiggly-underline">Questions?</span>
              <br />We Have Answers.
            </h2>

            <p className="text-muted-foreground text-lg font-medium leading-relaxed mb-10">
              Everything you need to know about the Innovior experience. Can't find what you're looking for?
            </p>

            {/* Contact prompt */}
            <div className="flex items-start gap-4 bg-card border-2 border-secondary/20 rounded-2xl p-6 shadow-md">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="font-heading font-black text-primary mb-1">Still have questions?</p>
                <p className="text-sm text-muted-foreground mb-3">Our team is happy to help you out personally.</p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-black px-5 py-2.5 rounded-xl btn-jelly text-sm"
                >
                  Contact Us
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;