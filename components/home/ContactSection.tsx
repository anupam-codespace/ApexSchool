import { Phone, Mail, MapPin } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";
import { formatPhoneNumber } from "@/lib/utils";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            We&apos;re here to answer your questions and help you learn more about our school.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Phone */}
          <div className="bg-secondary/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-primary text-white rounded-full mb-4">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Call Us</h3>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                className="block text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}
              </a>
              <a
                href={`tel:${SCHOOL_CONFIG.contact.secondary}`}
                className="block text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.secondary)}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="bg-secondary/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-accent text-white rounded-full mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Email Us</h3>
            <a
              href={`mailto:${SCHOOL_CONFIG.contact.email}`}
              className="text-sm text-muted-foreground hover:text-primary transition-colors break-all font-medium"
            >
              {SCHOOL_CONFIG.contact.email}
            </a>
          </div>

          {/* Address */}
          <div className="bg-secondary/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-primary text-white rounded-full mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Visit Us</h3>
            <address className="text-sm text-muted-foreground not-italic leading-relaxed">
              {SCHOOL_CONFIG.name}
              <br />
              {SCHOOL_CONFIG.address.line1}
              <br />
              {SCHOOL_CONFIG.address.line2}, PIN - {SCHOOL_CONFIG.address.pincode}
            </address>
          </div>
        </div>

        {/* Compact Location Strip */}
        <div className="mt-8 max-w-2xl mx-auto bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-center gap-3 text-center">
          <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Location:</span>{" "}
            {SCHOOL_CONFIG.address.full}
          </p>
        </div>
      </div>
    </section>
  );
}
