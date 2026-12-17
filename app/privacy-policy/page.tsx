import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

export const metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SCHOOL_CONFIG.name}, ${SCHOOL_CONFIG.address.short}.`,
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {SCHOOL_CONFIG.name} • Run by <strong>{SCHOOL_CONFIG.runBy}</strong>
        </p>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit an admission enquiry on the {SCHOOL_CONFIG.name} website, we
              collect the details you voluntarily provide, including Parent/Guardian Name,
              Contact Number, Email Address (optional), Child&apos;s Name, Class Applying For,
              Academic Session, and any additional message.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              Your information is used solely by the {SCHOOL_CONFIG.name} admission team to
              contact you regarding admission enquiries, school updates, and scheduling
              campus visits or information sessions.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              3. Data Protection &amp; Confidentiality
            </h2>
            <p>
              We respect your family&apos;s privacy. We do not sell, rent, or share your
              personal contact details with third-party marketers. Enquiry records are
              stored securely and accessed only by authorized school representatives.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-foreground mb-2">
              4. Contact Us
            </h2>
            <p>
              For any privacy-related questions or to request removal of your enquiry
              data, please contact us at{" "}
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
