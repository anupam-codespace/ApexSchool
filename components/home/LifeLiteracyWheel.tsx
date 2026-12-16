"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LIFE_LITERACY_DATA } from "@/config/lifeLiteracy";

// SVG Icon components matching reference website style
const LiteracyIcons = {
  social: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  learning: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  intellectual: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  physical: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  moral: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  tech: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  financial: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  emotional: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  ),
  environmental: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
      <path d="M7 3.34V5a3 3 0 0 0 3 3v0a2 2 0 0 1 2 2v0c0 1.1.9 2 2 2v0a2 2 0 0 0 2-2v0c0-1.1.9-2 2-2h3.17" />
      <path d="M11 21.95V18a2 2 0 0 0-2-2v0a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
    </svg>
  ),
  cultural: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  legal: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <path d="M12 3v18" />
      <path d="M5 7h14l-7 10z" />
      <line x1="9" y1="21" x2="15" y2="21" />
    </svg>
  ),
  digital: () => (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
};

export default function LifeLiteracyWheel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [rotation, setRotation] = useState(0);

  const totalSections = LIFE_LITERACY_DATA.length;
  const anglePerSection = 360 / totalSections;

  // Auto-rotation
  useEffect(() => {
    if (!isAutoRotating) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSections);
    }, 2000);

    return () => clearInterval(interval);
  }, [isAutoRotating, totalSections]);

  // Update rotation
  useEffect(() => {
    setRotation(-(activeIndex * anglePerSection));
  }, [activeIndex, anglePerSection]);

  const handleSectionClick = (index: number) => {
    setIsAutoRotating(false);
    setActiveIndex(index);
    setTimeout(() => setIsAutoRotating(true), 5000);
  };

  const activeLiteracy = LIFE_LITERACY_DATA[activeIndex];
  const IconComponent = LiteracyIcons[activeLiteracy.icon as keyof typeof LiteracyIcons];

  return (
    <section className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
            Life Literacy
          </h2>
          <p className="text-gray-600">
            Rotate the wheel below to know about the {totalSections} life literacies.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto mt-12">
          {/* Text Content - Left Side */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                <h3 
                  className="text-3xl md:text-4xl font-bold mb-6"
                  style={{ color: activeLiteracy.color }}
                >
                  {activeLiteracy.title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {activeLiteracy.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Wheel - Right Side */}
          <div className="order-1 lg:order-2 relative flex items-center justify-center">
            <div className="relative w-full max-w-[500px] aspect-square">
              {/* Rotating wheel */}
              <motion.div
                className="relative w-full h-full"
                animate={{ rotate: rotation }}
                transition={{
                  duration: 0.8,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                {/* Central circle with logo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden bg-gradient-to-br from-cyan-300 to-blue-400 shadow-2xl flex items-center justify-center">
                    <Image
                      src="/images/school-logo.jpg"
                      alt="Apex School"
                      fill
                      className="object-contain p-6"
                      priority
                    />
                  </div>
                </div>

                {/* Wheel segments */}
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    {/* Gradient for each section */}
                    {LIFE_LITERACY_DATA.map((item, index) => (
                      <radialGradient 
                        key={`gradient-${item.id}`} 
                        id={`grad-${item.id}`}
                      >
                        <stop offset="0%" stopColor={item.color} stopOpacity="1" />
                        <stop offset="100%" stopColor={item.color} stopOpacity="0.9" />
                      </radialGradient>
                    ))}
                  </defs>
                  
                  {/* Draw each pie slice */}
                  {LIFE_LITERACY_DATA.map((item, index) => {
                    const startAngle = (index * anglePerSection - 90) * (Math.PI / 180);
                    const endAngle = ((index + 1) * anglePerSection - 90) * (Math.PI / 180);
                    const radius = 200;
                    const innerRadius = 90;
                    
                    const x1 = 200 + radius * Math.cos(startAngle);
                    const y1 = 200 + radius * Math.sin(startAngle);
                    const x2 = 200 + radius * Math.cos(endAngle);
                    const y2 = 200 + radius * Math.sin(endAngle);
                    const x3 = 200 + innerRadius * Math.cos(endAngle);
                    const y3 = 200 + innerRadius * Math.sin(endAngle);
                    const x4 = 200 + innerRadius * Math.cos(startAngle);
                    const y4 = 200 + innerRadius * Math.sin(startAngle);
                    
                    const largeArcFlag = anglePerSection > 180 ? 1 : 0;
                    
                    const pathData = [
                      `M ${x1} ${y1}`,
                      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                      `L ${x3} ${y3}`,
                      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
                      'Z'
                    ].join(' ');
                    
                    return (
                      <path
                        key={item.id}
                        d={pathData}
                        fill={`url(#grad-${item.id})`}
                        stroke="white"
                        strokeWidth="2"
                        className={`cursor-pointer transition-opacity duration-300 ${
                          index === activeIndex ? 'opacity-100' : 'opacity-70 hover:opacity-90'
                        }`}
                        onClick={() => handleSectionClick(index)}
                      />
                    );
                  })}
                </svg>

                {/* Icons on wheel */}
                {LIFE_LITERACY_DATA.map((item, index) => {
                  const angle = index * anglePerSection;
                  const iconRadius = 145;
                  const angleRad = (angle - 90) * (Math.PI / 180);
                  const x = 50 + iconRadius * Math.cos(angleRad) / 4;
                  const y = 50 + iconRadius * Math.sin(angleRad) / 4;
                  
                  const Icon = LiteracyIcons[item.icon as keyof typeof LiteracyIcons];
                  
                  return (
                    <div
                      key={item.id}
                      className="absolute cursor-pointer"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
                        transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      onClick={() => handleSectionClick(index)}
                    >
                      <div className={`transition-transform duration-300 ${
                        index === activeIndex ? 'scale-125' : 'scale-100 hover:scale-110'
                      }`}>
                        <Icon />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
