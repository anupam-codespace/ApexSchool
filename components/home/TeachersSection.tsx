"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Teacher {
  id: number;
  name: string;
  designation: string;
  qualification: string;
  experience?: string;
  image: string;
}

const TEACHERS: Teacher[] = [
  {
    id: 1,
    name: "Dibakar Sarma",
    designation: "Principal",
    qualification: "M.A, B.Ed, D.El.Ed",
    experience: "15 years Teaching experience",
    image: "/images/teachers/teacher-1.jpg",
  },
  {
    id: 2,
    name: "Mehbooba Aktar Laskar",
    designation: "Assistant Teacher",
    qualification: "M.Sc, B.Ed (Pursuing)",
    image: "/images/teachers/teacher-2.jpg",
  },
  {
    id: 3,
    name: "Mayuri Roy",
    designation: "TGT, Bengali",
    qualification: "M.A, B.Ed (Pursuing)",
    image: "/images/teachers/teacher-3.jpg",
  },
  {
    id: 4,
    name: "Priya Malakar",
    designation: "Assistant Teacher",
    qualification: "B.A",
    image: "/images/teachers/teacher-4.jpg",
  },
  {
    id: 5,
    name: "Nikita Das",
    designation: "TGT, Science",
    qualification: "B.Sc, B.Ed",
    image: "/images/teachers/teacher-5.jpg",
  },
  {
    id: 6,
    name: "Paromita Nag",
    designation: "Assistant Teacher",
    qualification: "B.A",
    image: "/images/teachers/teacher-6.jpg",
  },
  {
    id: 7,
    name: "Shakil Ahmed Mazumder",
    designation: "Assistant Teacher",
    qualification: "B.Sc, D.Pharm",
    image: "/images/teachers/teacher-7.jpg",
  },
  {
    id: 8,
    name: "Sushmita Nath",
    designation: "Assistant Teacher",
    qualification: "B.A, D.El.Ed",
    image: "/images/teachers/teacher-8.jpg",
  },
  {
    id: 9,
    name: "Tahmina Farhaj Barbhuiya",
    designation: "Assistant Teacher",
    qualification: "B.Sc, B.Ed (Pursuing)",
    image: "/images/teachers/teacher-9.jpg",
  },
  {
    id: 10,
    name: "Talha Ansari",
    designation: "TGT, S.Science",
    qualification: "B.A, B.Ed, D.El.Ed",
    image: "/images/teachers/teacher-10.jpg",
  },
];

export default function TeachersSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TEACHERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TEACHERS.length) % TEACHERS.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TEACHERS.length);
  };

  const teacher = TEACHERS[currentIndex];

  return (
    <section id="faculty" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Our Dedicated Faculty
          </h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full mb-3" />
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Experienced and passionate educators committed to nurturing every child&apos;s academic and personal growth.
          </p>
        </div>

        <div
          className="relative bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left: Full-bleed 4:3 Portrait Frame */}
            <div className="md:col-span-5 relative aspect-[4/3] bg-white overflow-hidden">
              {TEACHERS.map((t, index) => (
                <img
                  key={t.id}
                  src={t.image}
                  alt={t.name}
                  loading="eager"
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500",
                    index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  )}
                />
              ))}
            </div>

            {/* Right: Teacher Details (Name -> Designation -> Qualification -> Experience) */}
            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                {teacher.name}
              </h3>

              <p className="text-sm font-semibold text-blue-700 mb-5">
                {teacher.designation}
              </p>

              <div className="space-y-3.5 text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-900 shadow-sm flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Qualification
                    </p>
                    <p className="text-base font-medium text-slate-800">
                      {teacher.qualification}
                    </p>
                  </div>
                </div>

                {teacher.experience && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-sm flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Experience
                      </p>
                      <p className="text-base font-medium text-slate-800">
                        {teacher.experience}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Controls */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {TEACHERS.map((t, index) => (
                    <button
                      key={t.id}
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`View ${t.name}`}
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        index === currentIndex
                          ? "w-6 bg-blue-600"
                          : "w-2 bg-slate-200 hover:bg-slate-300"
                      )}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous teacher"
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next teacher"
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
