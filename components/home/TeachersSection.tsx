"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Award, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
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
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left: 4:5 Portrait Frame */}
            <div className="md:col-span-5 p-5 sm:p-6 bg-gradient-to-br from-blue-50 via-white to-amber-50/40 flex justify-center">
              <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-xl overflow-hidden bg-white shadow-md border-2 border-blue-100">
                <img
                  key={teacher.id}
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top transition-opacity duration-500"
                />
              </div>
            </div>

            {/* Right: Teacher Details */}
            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold w-fit mb-4 border border-blue-100">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>{teacher.designation}</span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                {teacher.name}
              </h3>

              <div className="space-y-3 text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5 text-amber-600" />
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
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/60 flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-5 h-5 text-blue-600" />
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
