"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  headline: string;
  subtext: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  image: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    headline: "Where Every Young Mind Begins Its Journey",
    subtext:
      "Building strong foundations through meaningful learning, creativity and individual attention.",
    primaryCTA: "Explore Our School",
    secondaryCTA: "Enquire for Admission",
    image: "/images/hero-1.jpg",
  },
  {
    id: 2,
    headline: "Learn Today. Lead Tomorrow.",
    subtext:
      "Encouraging curiosity, confidence and the skills children need to grow.",
    primaryCTA: "Learn More",
    image: "/images/hero-2.jpg",
  },
  {
    id: 3,
    headline: "Guided by Teachers. Inspired to Achieve.",
    subtext:
      "A supportive learning environment where every child receives encouragement, guidance and attention.",
    image: "/images/hero-3.jpg",
  },
  {
    id: 4,
    headline: "Preparing Young Minds for a Changing World",
    subtext:
      "Combining strong academic foundations with creativity, digital awareness and modern learning experiences.",
    image: "/images/hero-4.jpg",
  },
  {
    id: 5,
    headline: "Give Your Child the Right Start",
    subtext: "Admissions enquiry open for Nursery to Class VI.",
    primaryCTA: "Enquire Now",
    image: "/images/hero-5.jpg",
  },
];

const AUTO_ADVANCE_DELAY = 5000; // 5 seconds

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((current) => (current + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((current) =>
      current === 0 ? SLIDES.length - 1 : current - 1
    );
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, AUTO_ADVANCE_DELAY);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          </div>

          {/* Content */}
          <div className="relative z-20 h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  {slide.headline}
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                  {slide.subtext}
                </p>
                {(slide.primaryCTA || slide.secondaryCTA) && (
                  <div className="flex flex-wrap gap-4">
                    {slide.primaryCTA && (
                      <Button
                        size="lg"
                        onClick={() => handleNavClick("#admissions")}
                        className="font-semibold text-base px-8 py-6"
                      >
                        {slide.primaryCTA}
                      </Button>
                    )}
                    {slide.secondaryCTA && (
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => handleNavClick("#about")}
                        className="font-semibold text-base px-8 py-6 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
                      >
                        {slide.secondaryCTA}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "h-2 rounded-full transition-all",
              index === currentIndex
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/75"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
