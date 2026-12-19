"use client";

import { useState, useEffect } from "react";
import { SCHOOL_CONFIG } from "@/config/school";

const ALL_PHOTOS = Array.from({ length: 11 }, (_, i) => `/images/academic/photo-${i + 1}.jpg`);

// Distinct photo sequences per card so no two cards show the same photo at the same time
const PHOTO_SETS = [
  [ALL_PHOTOS[0], ALL_PHOTOS[3], ALL_PHOTOS[6], ALL_PHOTOS[9]],
  [ALL_PHOTOS[1], ALL_PHOTOS[4], ALL_PHOTOS[7], ALL_PHOTOS[10]],
  [ALL_PHOTOS[2], ALL_PHOTOS[5], ALL_PHOTOS[8], ALL_PHOTOS[0]],
];

const ACADEMIC_PROGRAMMES = [
  {
    stage: "Early Years Foundation",
    classes: ["Nursery", "LKG", "UKG"],
    accentColor: "border-amber-400 bg-amber-50/60",
    description:
      "A warm, joyful play-based curriculum designed to spark natural curiosity, build early language and numeracy skills, and help young learners feel safe, happy, and excited for school every day.",
    focus: [
      "Phonics, Rhymes & Storytelling",
      "Hands-on Number & Shape Play",
      "Creative Art, Music & Movement",
      "Social, Emotional & Motor Skills",
    ],
  },
  {
    stage: "Primary School",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    accentColor: "border-rose-400 bg-rose-50/50",
    description:
      "Building strong academic foundations in reading, writing, mathematics, and environmental studies through interactive classroom activities, regular practice, and caring individual attention.",
    focus: [
      "Fluent Reading, Grammar & Writing",
      "Conceptual & Mental Mathematics",
      "Science & Environmental Discovery",
      "Confident Speaking & Teamwork",
    ],
  },
  {
    stage: "Upper Primary",
    classes: ["Class VI"],
    accentColor: "border-indigo-400 bg-indigo-50/50",
    description:
      "Transitioning students toward deeper analytical thinking, structured subject mastery, and independent problem-solving to build confidence for higher secondary education.",
    focus: [
      "In-Depth Subject Mastery",
      "Logical & Critical Thinking",
      "Science Projects & Lab Activities",
      "Exam Readiness & Study Skills",
    ],
  },
];

export default function AcademicProgrammes() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToAdmission = () => {
    const el = document.querySelector("#admissions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="academics" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Academic Programmes
          </h2>
          <p className="text-lg text-muted-foreground">
            Thoughtfully designed stages from Nursery to Class VI, nurturing every child&apos;s
            curiosity, confidence, and love for learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {ACADEMIC_PROGRAMMES.map((programme, pIdx) => {
            const photos = PHOTO_SETS[pIdx];
            return (
              <div key={programme.stage} className="flex flex-col">
                {/* Auto-sliding 4:3 photo frame outside/above the box */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100 shadow-sm">
                  {photos.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${programme.stage} activity ${idx + 1}`}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        idx === slideIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>

                {/* Details box below the picture */}
                <div
                  className={`rounded-2xl border border-slate-200/80 ${programme.accentColor} p-6 shadow-sm hover:shadow-md transition-shadow flex-1 flex flex-col justify-between`}
                >
                  <div>
                    <div className="mb-3">
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        {programme.stage}
                      </h3>
                      <p className="text-sm font-semibold text-blue-700 mt-0.5">
                        {programme.classes.join(" • ")}
                      </p>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {programme.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-4 border-t border-slate-200/70">
                    {programme.focus.map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <span className="h-2 w-2 bg-amber-500 rounded-full flex-shrink-0" />
                        <span className="text-sm font-medium text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Limited Seats Banner */}
        <div className="mt-14 bg-slate-900 rounded-2xl p-8 md:p-12 text-white text-center shadow-xl border border-amber-400/30">
          <h3 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-amber-300 mb-3">
            LIMITED SEATS
          </h3>
          <p className="text-base md:text-lg text-slate-200 max-w-2xl mx-auto mb-6">
            Every class from Nursery to Class VI has a focused capacity of{" "}
            <span className="font-bold text-white underline decoration-amber-400">
              {SCHOOL_CONFIG.classCapacity} students
            </span>{" "}
            so each child receives personal care and guidance.
          </p>
          <button
            onClick={scrollToAdmission}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-base transition-colors shadow-md"
          >
            Enquire for Admission
          </button>
        </div>
      </div>
    </section>
  );
}
