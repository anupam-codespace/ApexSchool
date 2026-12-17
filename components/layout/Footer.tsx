"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";
import { formatPhoneNumber } from "@/lib/utils";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* School Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-white flex-shrink-0">
                <Image
                  src="/images/school-logo.jpg"
                  alt="Apex Public Central School"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="font-heading font-bold text-lg leading-tight">
                {SCHOOL_CONFIG.name}
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-3">
              Building strong foundations through meaningful learning, creativity and
              individual attention.
            </p>
            <p className="text-xs text-slate-300">
              Run by <strong className="text-white font-bold">{SCHOOL_CONFIG.runBy}</strong>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programmes */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">
              Academic Programmes
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Nursery, LKG, UKG</li>
              <li>Class I – V</li>
              <li>Class VI</li>
              <li className="pt-2 text-emerald-400 font-medium">
                Opening {SCHOOL_CONFIG.openingYear} • Admissions Open ({SCHOOL_CONFIG.academicSession})
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                  className="flex items-start gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SCHOOL_CONFIG.contact.secondary}`}
                  className="flex items-start gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{formatPhoneNumber(SCHOOL_CONFIG.contact.secondary)}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                  className="flex items-start gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span className="break-all">{SCHOOL_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {SCHOOL_CONFIG.address.line1}
                    <br />
                    {SCHOOL_CONFIG.address.line2}, PIN - {SCHOOL_CONFIG.address.pincode}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400 text-center md:text-left">
              © {currentYear} {SCHOOL_CONFIG.name}. Run by{" "}
              <strong className="text-slate-300">{SCHOOL_CONFIG.runBy}</strong>. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          {/* Developer Attribution */}
          <div className="mt-6 text-center space-y-1">
            <p className="text-xs text-slate-500">
              Designed &amp; Developed by{" "}
              <a
                href="https://onexmedia.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white font-medium transition-colors underline underline-offset-2"
              >
                ergonomix
              </a>
            </p>
            <p className="text-[11px] text-slate-600">
              Last modified: 18 Dec 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
