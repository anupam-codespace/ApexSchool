import { Quote } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

export default function PrincipalMessage() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2">
              A Message from Our C.E.O
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto" />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-slate-100">
            <Quote className="h-10 w-10 text-primary/20 mb-4" />
            <div className="space-y-4 text-muted-foreground leading-relaxed text-base md:text-lg">
              <p className="font-medium text-foreground">
                Every child&apos;s journey begins with encouragement, care, and the right
                foundation.
              </p>
              <p>
                At {SCHOOL_CONFIG.name}, our mission is to build a joyful, disciplined, and
                future-ready school in Algapur where young minds from Nursery to Class VI
                feel valued, inspired, and eager to learn every single day.
              </p>
              <p>
                Opening in {SCHOOL_CONFIG.openingYear}, we invite parents to take the first
                step with us—submit an admission enquiry today and let&apos;s shape a bright
                tomorrow for your child together.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="font-heading font-bold text-lg text-foreground">
                {SCHOOL_CONFIG.ceo.designation} – {SCHOOL_CONFIG.ceo.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {SCHOOL_CONFIG.ceo.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
