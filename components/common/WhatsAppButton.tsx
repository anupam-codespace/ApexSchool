"use client";

import { MessageCircle } from "lucide-react";
import { SCHOOL_CONFIG } from "@/config/school";

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hello, I am interested in admission enquiries at ${SCHOOL_CONFIG.name}.`
    );
    const whatsappNumber = SCHOOL_CONFIG.contact.whatsapp.replace(/\D/g, "");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 h-14 w-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg z-40 flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </button>
  );
}
