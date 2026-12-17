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
    emoji: "🧸",
    accentColor: "border-amber-400 bg-amber-50/60",
    description:
      "Joyful play-based learning that sparks curiosity, builds early language and numeracy, and helps little ones love coming to school.",
    focus: [
      "Phonics & Storytelling",
      "Hands-on Number Play",
      "Art, Music & Movement",
      "Social & Motor Skills",
    ],
  },
  {
    stage: "Primary School",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    emoji: "📖",
    accentColor: "border-rose-400 bg-rose-50/50",
    description:
      "Strong foundational skills in reading, writing, mathematics, and environmental awareness with caring individual attention.",
    focus: [
      "Fluent Reading & Writing",
      "Conceptual Mathematics",
      "Science & Nature Discovery",
      "Confident Communication",
    ],
  },
  {
    stage: "Upper Primary",
    classes: ["Class VI"],
    emoji: "🚀",
    accentColor: "border-indigo-400 bg-indigo-50/50",
    description:
      "Deepening analytical thinking, subject mastery, and independent problem-solving to prepare students for higher classes.",
    focus: [
      "Subject-Based Mastery",
      "Logical & Critical Thinking",
      "Project & Lab Activities",
      "Academic Confidence",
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
              <div
                key={programme.stage}
                className={`rounded-2xl border-t-4 ${programme.accentColor} p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between`}
              >
                <div>
                  {/* Auto-sliding photo frame */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-slate-100">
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

                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{programme.emoji}</span>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        {programme.stage}
                      </h3>
                      <p className="text-sm font-semibold text-slate-700">
                        {programme.classes.join(" • ")}
                      </p>
                    </div>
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
            Enquire for Admission →
          </button>
        </div>
      </div>
    </section>
  );
}
