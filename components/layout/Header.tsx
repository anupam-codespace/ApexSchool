"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone, Mail } from "lucide-react";
import { SCHOOL_CONFIG, NAVIGATION_ITEMS } from "@/config/school";
import { Button } from "@/components/ui/button";
import { cn, formatPhoneNumber } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white shadow-md"
            : "bg-white/95 backdrop-blur-sm"
        )}
      >
        {/* Top contact bar - hidden on mobile */}
        <div className="hidden lg:block bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-6">
                <a
                  href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Phone className="h-4 w-4" />
                  <span>{formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}</span>
                </a>
                <a
                  href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SCHOOL_CONFIG.contact.email}</span>
                </a>
              </div>
              <div className="text-xs">
                Admissions Open for {SCHOOL_CONFIG.academicSession}
              </div>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-3 hover:opacity-90 transition-opacity"
            >
              <div className="relative h-12 w-12 lg:h-14 lg:w-14">
                <Image
                  src="/images/school-logo.jpg"
                  alt="Apex Public Central School Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-left">
                <div className="font-heading font-bold text-base lg:text-lg leading-tight text-foreground">
                  {SCHOOL_CONFIG.name}
                </div>
                <div className="text-[11px] lg:text-xs text-muted-foreground">
                  {SCHOOL_CONFIG.address.short}
                </div>
              </div>
            </button>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <Button
                onClick={() => handleNavClick("#admissions")}
                size="lg"
                className="font-semibold"
              >
                Enquire for Admission
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-secondary rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <nav className="fixed top-16 right-0 bottom-0 w-80 max-w-full bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex flex-col gap-2 mb-6">
                {NAVIGATION_ITEMS.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="px-4 py-3 text-left text-base font-medium text-foreground hover:bg-secondary rounded-md transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <Button
                onClick={() => handleNavClick("#admissions")}
                className="w-full"
                size="lg"
              >
                Enquire for Admission
              </Button>

              <div className="mt-6 pt-6 border-t space-y-3">
                <a
                  href={`tel:${SCHOOL_CONFIG.contact.primary}`}
                  className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>{formatPhoneNumber(SCHOOL_CONFIG.contact.primary)}</span>
                </a>
                <a
                  href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                  className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SCHOOL_CONFIG.contact.email}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
