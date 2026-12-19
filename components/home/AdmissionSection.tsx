import AdmissionForm from "./AdmissionForm";
import { Phone } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";
import { formatPhoneNumber } from "@/lib/utils";

export default function AdmissionSection() {
  return (
    <section id="admissions" className="py-16 lg:py-24 bg-gradient-to-b from-secondary/30 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Take the First Step Towards a Brighter Future
            </h2>
            <p className="text-lg text-muted-foreground">
              Interested in joining {SCHOOL_CONFIG.name}? Share a few details
              and our admission team will get in touch with you.
            </p>
          </div>

          <AdmissionForm />

          <div className="mt-8 bg-blue-50/70 border border-blue-200/80 rounded-2xl p-5 md:p-6 text-center">
            <p className="text-sm font-medium text-slate-700 mb-4">
              Have questions? Speak directly with our admission desk:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                className="inline-flex items-center gap-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all w-full sm:w-auto justify-center"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400 text-slate-900">
                  <Phone className="h-4 w-4" />
                </span>
                <span>Call {formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
