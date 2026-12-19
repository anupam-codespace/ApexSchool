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
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-14 w-14 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl shadow-md ring-4 ring-blue-100 mb-4">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900 mb-3">Call Us</h3>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                className="block text-slate-600 hover:text-blue-700 transition-colors font-medium"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}
              </a>
              <a
                href={`tel:${SCHOOL_CONFIG.contact.secondary}`}
                className="block text-slate-600 hover:text-blue-700 transition-colors font-medium"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.secondary)}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-14 w-14 bg-gradient-to-br from-amber-400 to-amber-500 text-slate-900 rounded-2xl shadow-md ring-4 ring-amber-100 mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900 mb-3">Email Us</h3>
            <a
              href={`mailto:${SCHOOL_CONFIG.contact.email}`}
              className="text-sm text-slate-600 hover:text-blue-700 transition-colors break-all font-medium"
            >
              {SCHOOL_CONFIG.contact.email}
            </a>
          </div>

          {/* Address */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-14 w-14 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl shadow-md ring-4 ring-blue-100 mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900 mb-3">Visit Us</h3>
            <address className="text-sm text-slate-600 not-italic leading-relaxed">
              {SCHOOL_CONFIG.name}
              <br />
              {SCHOOL_CONFIG.address.line1}
              <br />
              {SCHOOL_CONFIG.address.line2}, PIN - {SCHOOL_CONFIG.address.pincode}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
