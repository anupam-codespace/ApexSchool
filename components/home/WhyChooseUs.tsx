"use client";

import { useState, useEffect } from "react";

const FEATURES = [
  {
    emoji: "🎒",
    bg: "bg-blue-50 border-blue-200",
    title: "Student-Centred Learning",
    description:
      "Every child's unique learning style and pace is respected, encouraged, and supported.",
  },
  {
    emoji: "👩‍🏫",
    bg: "bg-emerald-50 border-emerald-200",
    title: "Caring Teaching Environment",
    description:
      "Dedicated educators create a warm, joyful, and encouraging atmosphere in every classroom.",
  },
  {
    emoji: "📚",
    bg: "bg-amber-50 border-amber-200",
    title: "Strong Foundational Education",
    description:
      "Solid early foundations in reading, writing, numeracy, and logical thinking from Nursery onwards.",
  },
  {
    emoji: "🎨",
    bg: "bg-rose-50 border-rose-200",
    title: "Creativity & Critical Thinking",
    description:
      "Activity-based learning that sparks curiosity, imagination, and confident problem-solving.",
  },
  {
    emoji: "🌟",
    bg: "bg-purple-50 border-purple-200",
    title: "Individual Attention",
    description:
      "With 40 seats per class, every child receives personal guidance and care.",
  },
  {
    emoji: "🤝",
    bg: "bg-cyan-50 border-cyan-200",
    title: "Holistic Child Development",
    description:
      "A balanced focus on academics, sports, values, communication, and social confidence.",
  },
];

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide on mobile every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Apex Public Central School?
          </h2>
          <p className="text-lg text-muted-foreground">
            A joyful, safe, and inspiring place where children build confidence and a
            lifelong love for learning.
          </p>
        </div>

        {/* Mobile auto-sliding card */}
        <div className="md:hidden">
          <div className="relative overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {FEATURES.map((feature) => (
                <div key={feature.title} className="w-full flex-shrink-0 px-1">
                  <div className={`p-6 rounded-2xl border ${feature.bg} shadow-sm`}>
                    <div className="text-4xl mb-3">{feature.emoji}</div>
                    <h3 className="font-heading text-xl font-bold mb-2 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {FEATURES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? "w-6 bg-primary" : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop & Tablet grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`p-7 rounded-2xl border ${feature.bg} shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <h3 className="font-heading text-xl font-bold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
