"use client";

import { Bell, Calendar } from "lucide-react";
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

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Admissions Enquiry Open — {SCHOOL_CONFIG.academicSession}
                  </h3>
                  <span className="inline-block px-3 py-0.5 bg-accent/10 text-accent text-xs font-semibold rounded-full mt-1">
                    Admission &amp; Press Update
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Opening {SCHOOL_CONFIG.openingYear}</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              {SCHOOL_CONFIG.name} (Run by <strong>{SCHOOL_CONFIG.runBy}</strong>) is
              opening in {SCHOOL_CONFIG.openingYear} at {SCHOOL_CONFIG.address.full}.
              Admission enquiries are now open for Nursery to Class VI.
            </p>

            <button
              onClick={() => {
                const element = document.querySelector("#admissions");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Submit an Admission Enquiry →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
