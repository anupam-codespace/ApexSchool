"use client";

import { useState, useEffect } from "react";
import { SCHOOL_CONFIG } from "@/config/school";

const ABOUT_SLIDES = [
  {
    title: "Joyful Classroom Learning",
    subtitle: "Interactive, teacher-guided activities for curious young minds",
    gradient: "from-blue-500/20 via-sky-400/20 to-emerald-400/20",
    emoji: "📚",
  },
  {
    title: "Creative Play & Exploration",
    subtitle: "Building imagination through art, music, and hands-on play",
    gradient: "from-amber-400/20 via-orange-300/20 to-rose-400/20",
    emoji: "🎨",
  },
  {
    title: "Caring & Individual Attention",
    subtitle: "Every child is supported, encouraged, and celebrated",
    gradient: "from-emerald-400/20 via-teal-400/20 to-cyan-400/20",
    emoji: "🌱",
  },
  {
    title: "Active Outdoor & Group Play",
    subtitle: "Developing teamwork, confidence, and healthy habits",
    gradient: "from-indigo-400/20 via-purple-400/20 to-pink-400/20",
    emoji: "⚽",
  },
];

export default function AboutSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              Opening {SCHOOL_CONFIG.openingYear} • Run by <strong>{SCHOOL_CONFIG.runBy}</strong>
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              More Than Education. A Foundation for Life.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                At <span className="font-semibold text-foreground">{SCHOOL_CONFIG.name}</span>,
                we believe every child deserves an environment where curiosity is encouraged,
                learning is meaningful and every achievement is valued.
              </p>
              <p>
                Our aim is to nurture confident, responsible and thoughtful learners through
                a balanced approach to education. We focus on building strong academic
                foundations while encouraging creativity, communication and problem-solving skills.
              </p>
              <p>
                From Nursery through Class VI, we provide a warm, joyful learning environment
                where children feel safe to explore, question and grow.
              </p>
            </div>
          </div>

          {/* Auto-sliding 4-photo showcase */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
              {ABOUT_SLIDES.map((slide, index) => (
                <div
                  key={slide.title}
                  className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} flex flex-col items-center justify-center p-8 text-center transition-opacity duration-700 ${
                    index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <div className="text-6xl mb-4">{slide.emoji}</div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground max-w-sm">
                    {slide.subtitle}
                  </p>
                </div>
              ))}

              {/* Slide indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {ABOUT_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentSlide ? "w-6 bg-primary" : "w-2 bg-slate-400/50"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
