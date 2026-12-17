import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

export const metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${SCHOOL_CONFIG.name}, ${SCHOOL_CONFIG.address.short}.`,
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {SCHOOL_CONFIG.name} • Run by <strong>{SCHOOL_CONFIG.runBy}</strong>
        </p>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              1. Admission Enquiries
            </h2>
            <p>
              Submitting an admission enquiry form on this website expresses interest in
              enrolling your child at {SCHOOL_CONFIG.name} ({SCHOOL_CONFIG.address.full}).
              An enquiry submission does not constitute a confirmed admission or seat
              reservation.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              2. Admission Process &amp; Seat Capacity
            </h2>
            <p>
              Each class from Nursery to Class VI has a planned maximum capacity of{" "}
              {SCHOOL_CONFIG.classCapacity} students. Final admission is subject to
              document verification, age eligibility, and official confirmation by the
              school administration.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              3. Website Content
            </h2>
            <p>
              All information on this website is provided for general guidance for parents
              and visitors. {SCHOOL_CONFIG.name} reserves the right to update academic
              schedules, policies, and announcements as required.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              4. Contact
            </h2>
            <p>
              For official clarifications, please reach out to{" "}
              <a
                href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                className="text-primary hover:underline"
              >
                {SCHOOL_CONFIG.contact.email}
              </a>{" "}
              or call {SCHOOL_CONFIG.contact.primary}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
