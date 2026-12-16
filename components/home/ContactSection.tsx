import { Phone, Mail, MapPin, Clock } from "lucide-react";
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <div className="bg-secondary/50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-primary text-white rounded-full mb-4">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Call Us</h3>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}
              </a>
              <a
                href={`tel:${SCHOOL_CONFIG.contact.secondary}`}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {formatPhoneNumber(SCHOOL_CONFIG.contact.secondary)}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="bg-secondary/50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-accent text-white rounded-full mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Email Us</h3>
            <a
              href={`mailto:${SCHOOL_CONFIG.contact.email}`}
              className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
            >
              {SCHOOL_CONFIG.contact.email}
            </a>
          </div>

          {/* Address */}
          <div className="bg-secondary/50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-primary text-white rounded-full mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Visit Us</h3>
            <address className="text-sm text-muted-foreground not-italic">
              {SCHOOL_CONFIG.address.line1}
              <br />
              {SCHOOL_CONFIG.address.line2}
              <br />
              {SCHOOL_CONFIG.address.city}, {SCHOOL_CONFIG.address.state}{" "}
              {SCHOOL_CONFIG.address.pincode}
            </address>
          </div>

          {/* Office Hours */}
          <div className="bg-secondary/50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-accent text-white rounded-full mb-4">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold mb-3">Office Hours</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{SCHOOL_CONFIG.officeHours.weekdays}</p>
              <p>{SCHOOL_CONFIG.officeHours.saturday}</p>
              <p>{SCHOOL_CONFIG.officeHours.sunday}</p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 bg-gradient-to-br from-secondary to-accent/10 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-12 w-12 mx-auto mb-3 opacity-40" />
            <p className="text-sm">[Google Maps Location]</p>
            <p className="text-xs mt-1">To be configured with verified address</p>
          </div>
        </div>
      </div>
    </section>
  );
}
