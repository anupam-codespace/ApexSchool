"use client";

import { useState, useRef } from "react";
import { SCHOOL_CONFIG } from "@/config/school";

const VIDEOS = [
  "/videos/video-1.mp4",
  "/videos/video-2.mp4",
  "/videos/video-3.mp4",
];

export default function AboutSection() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleVideoEnded = () => {
    setCurrentVideo((prev) => (prev + 1) % VIDEOS.length);
  };

  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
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
                From{" "}
                <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">
                  Nursery
                </span>{" "}
                through{" "}
                <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">
                  Class VI
                </span>
                , we provide a warm, joyful learning environment where children feel safe to
                explore, question and grow.
              </p>
            </div>
          </div>

          {/* Continuous Looping Video Frame */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900">
              <video
                ref={videoRef}
                key={VIDEOS[currentVideo]}
                src={VIDEOS[currentVideo]}
                autoPlay
                muted
                playsInline
                onEnded={handleVideoEnded}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-200/40 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
