"use client";

import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

export default function NoticesSection() {
  return (
    <section id="notices" className="py-16 lg:py-24 bg-gradient-to-b from-secondary/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Latest Announcements
          </h2>
          <p className="text-lg text-muted-foreground">
            Important updates from {SCHOOL_CONFIG.name}.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
            {/* Press Meet Poster */}
            <div className="relative w-full aspect-[16/9] bg-slate-100">
              <Image
                src="/images/press-meet-poster.jpg"
                alt="Official Press Meet & Media Interaction - Apex Public Central School"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="p-6 md:p-8">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                Official Press Meet &amp; Media Interaction
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {SCHOOL_CONFIG.name} (Run by <strong>{SCHOOL_CONFIG.runBy}</strong>) is
                hosting an Official Press Meet &amp; Media Interaction to present our
                Vision, Mission, Admission Process, Educational Philosophy, Infrastructure,
                and Future Roadmap for delivering quality education.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-6 p-4 bg-amber-50/70 rounded-xl border border-amber-200/70 text-sm">
                <div className="flex items-center gap-2.5 text-slate-800">
                  <Calendar className="h-4 w-4 text-amber-600 flex-shrink-0" />
                  <span>
                    <strong>Date:</strong> Saturday, 19-12-2026
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-800">
                  <Clock className="h-4 w-4 text-amber-600 flex-shrink-0" />
                  <span>
                    <strong>Time:</strong> 2:00 PM
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <MapPin className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Venue:</strong> Sothik Pother Dishari Trust Office, Ward No 3,
                    Hailakandi Town
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  const element = document.querySelector("#admissions");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition-colors shadow-sm"
              >
                Submit an Admission Enquiry →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
