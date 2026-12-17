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

          <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Have questions? Speak directly with our admission desk:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              <a
                href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm w-full sm:w-auto justify-center"
              >
                <Phone className="h-4 w-4" />
                {formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}
              </a>
              <a
                href={`tel:${SCHOOL_CONFIG.contact.secondary}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm w-full sm:w-auto justify-center"
              >
                <Phone className="h-4 w-4" />
                {formatPhoneNumber(SCHOOL_CONFIG.contact.secondary)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
