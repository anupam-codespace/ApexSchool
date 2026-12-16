"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LIFE_SKILLS_DATA } from "@/config/lifeSkills";

export default function LifeSkillsWheel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [rotation, setRotation] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalSections = LIFE_SKILLS_DATA.length;
  const anglePerSection = 360 / totalSections;

  // Auto-rotation effect
  useEffect(() => {
    if (isAutoRotating) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % totalSections);
      }, 2000); // Change every 2 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoRotating, totalSections]);

  // Update rotation when active index changes
  useEffect(() => {
    setRotation(-(activeIndex * anglePerSection));
  }, [activeIndex, anglePerSection]);

  const handleSectionClick = (index: number) => {
    setIsAutoRotating(false);
    setActiveIndex(index);
    // Resume auto-rotation after 5 seconds of inactivity
    setTimeout(() => {
      setIsAutoRotating(true);
    }, 5000);
  };

  const activeSkill = LIFE_SKILLS_DATA[activeIndex];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-secondary/20 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Life Skills & Values
          </h2>
          <p className="text-lg text-muted-foreground">
            Developing well-rounded individuals through essential life skills and core values
          </p>
        </div>

        {/* Wheel and Content Container */}
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Spinning Wheel */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Wheel Container */}
              <motion.div
                className="relative w-full h-full"
                animate={{ rotate: rotation }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
              >
                {/* Center Logo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white">
                    <Image
                      src="/images/school-logo.jpg"
                      alt="Apex Public Central School"
                      fill
                      className="object-contain p-2"
                      priority
                    />
                  </div>
                </div>

                {/* Wheel Sections */}
                {LIFE_SKILLS_DATA.map((skill, index) => {
                  const angle = index * anglePerSection;
                  const isActive = index === activeIndex;
                  
                  return (
                    <motion.div
                      key={skill.id}
                      className="absolute top-0 left-0 w-full h-full"
                      style={{
                        transform: `rotate(${angle}deg)`,
                      }}
                    >
                      <div
                        className={`absolute top-0 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-300 ${
                          isActive ? "scale-110" : "scale-100 hover:scale-105"
                        }`}
                        onClick={() => handleSectionClick(index)}
                        style={{
                          transform: `translateX(-50%) rotate(-${angle}deg)`,
                        }}
                      >
                        <div
                          className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-3xl md:text-4xl transition-all duration-300 shadow-lg ${
                            isActive
                              ? "bg-white ring-4 ring-primary shadow-xl"
                              : "bg-white/90 hover:bg-white"
                          }`}
                          style={{
                            backgroundColor: isActive ? "white" : skill.color + "40",
                            borderColor: skill.color,
                            borderWidth: "3px",
                          }}
                        >
                          <span className="drop-shadow-sm">{skill.icon}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Outer Circle Border */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/20 pointer-events-none" />
              </motion.div>

              {/* Selection Indicator */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-30">
                <div className="w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-primary drop-shadow-lg" />
              </div>
            </div>
          </div>

          {/* Content Display */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                    style={{
                      backgroundColor: activeSkill.color + "30",
                      borderColor: activeSkill.color,
                      borderWidth: "3px",
                    }}
                  >
                    {activeSkill.icon}
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                    {activeSkill.title}
                  </h3>
                </div>

                <p className="text-lg font-medium text-foreground mb-4">
                  {activeSkill.description}
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  {activeSkill.details}
                </p>

                {/* Progress Indicators */}
                <div className="flex gap-2 mt-8 justify-center">
                  {LIFE_SKILLS_DATA.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleSectionClick(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "w-8 bg-primary"
                          : "w-2 bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to ${LIFE_SKILLS_DATA[index].title}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Navigation Dots (visible only on mobile) */}
        <div className="flex gap-2 justify-center mt-8 lg:hidden">
          {LIFE_SKILLS_DATA.map((skill, index) => (
            <button
              key={skill.id}
              onClick={() => handleSectionClick(index)}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${
                index === activeIndex
                  ? "scale-110 ring-2 ring-primary shadow-lg"
                  : "scale-90 opacity-70 hover:opacity-100"
              }`}
              style={{
                backgroundColor: skill.color + "40",
                borderColor: skill.color,
                borderWidth: "2px",
              }}
              aria-label={skill.title}
            >
              {skill.icon}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
