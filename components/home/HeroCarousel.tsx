"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

const DESKTOP_SLIDES = [
  { src: "/images/hero-desktop-1.jpg", alt: "Apex Public Central School - Building a Brighter Future", clickable: false },
  { src: "/images/hero-desktop-2.jpg", alt: "Apex Public Central School - Academic Excellence", clickable: false },
  { src: "/images/hero-desktop-3.jpg", alt: "Apex Public Central School - Guided by Teachers", clickable: false },
  { src: "/images/hero-desktop-4.jpg", alt: "Apex Public Central School - Enquiry With Us Right Now", clickable: true },
  { src: "/images/hero-desktop-5.jpg", alt: "Apex Public Central School - Where Every Young Mind Begins Its Journey", clickable: false },
  { src: "/images/hero-desktop-6.jpg", alt: "Apex Public Central School - Learn Today, Lead Tomorrow", clickable: false },
];

const MOBILE_SLIDES = [
  { src: "/images/hero-mobile-1.jpg", alt: "Apex Public Central School - Academic Excellence", clickable: false },
  { src: "/images/hero-mobile-2.jpg", alt: "Apex Public Central School - Guided by Teachers", clickable: false },
  { src: "/images/hero-mobile-3.jpg", alt: "Apex Public Central School - Building a Brighter Future", clickable: false },
  { src: "/images/hero-mobile-4.jpg", alt: "Apex Public Central School - Enquiry With Us Right Now", clickable: true },
];

const AUTO_ADVANCE_DELAY = 3500;

export default function HeroCarousel() {
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDesktopIndex((c) => (c + 1) % DESKTOP_SLIDES.length);
    setMobileIndex((c) => (c + 1) % MOBILE_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, AUTO_ADVANCE_DELAY);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const scrollToAdmission = () => {
    const el = document.querySelector("#admissions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-slate-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Desktop & Tablet 16:9 Carousel (Classy framed container) */}
      <div className="hidden md:block bg-gradient-to-b from-slate-50 to-white py-4 lg:py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg border border-slate-200/70">
            {DESKTOP_SLIDES.map((slide, index) => (
              <div
                key={slide.src}
                onClick={slide.clickable ? scrollToAdmission : undefined}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700",
                  index === desktopIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
                  slide.clickable && "cursor-pointer"
                )}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            {/* Desktop Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {DESKTOP_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setDesktopIndex(index)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    index === desktopIndex ? "w-8 bg-white shadow" : "w-2 bg-white/60 hover:bg-white/90"
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Carousel (cropped slightly from bottom) */}
      <div className="block md:hidden relative w-full aspect-[4/5] max-h-[78vh]">
        {MOBILE_SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            onClick={slide.clickable ? scrollToAdmission : undefined}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              index === mobileIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
              slide.clickable && "cursor-pointer"
            )}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ))}

        {/* Mobile Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {MOBILE_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setMobileIndex(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                index === mobileIndex ? "w-7 bg-white shadow" : "w-2 bg-white/60"
              )}
              aria-label={`Go to mobile slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
