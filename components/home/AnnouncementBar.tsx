"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

const ANNOUNCEMENTS = [
  `Admissions Enquiry Open — Nursery to Class VI for ${SCHOOL_CONFIG.academicSession}`,
  "Connect With Us for Admission Information",
  `Welcome to ${SCHOOL_CONFIG.name}`,
  "Limited Seats Available — Each Class Capacity: 40 Students",
];

export default function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="bg-blue-700 text-white py-3 overflow-hidden border-y border-amber-400/40">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <Bell className="h-5 w-5 flex-shrink-0 text-amber-300" />
          <div
            className="flex-1 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className={`flex gap-12 ${
                isPaused ? "" : "animate-scroll"
              }`}
              style={{
                animationDuration: "30s",
              }}
            >
              {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((announcement, index) => (
                <span
                  key={index}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {announcement}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll linear infinite;
        }
      `}</style>
    </div>
  );
}
